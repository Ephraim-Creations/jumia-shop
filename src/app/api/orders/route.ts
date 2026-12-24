import { NextRequest, NextResponse } from 'next/server';
import { desc, eq, inArray } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '@/db';
import { orderItems, orders } from '@/db/schema';
import { getServerSession } from '@/lib/auth';
import { getAllProducts } from '@/lib/products-service';
import {
  sendAdminOrderAlertEmail,
  sendOrderConfirmationEmail,
} from '@/lib/email';

function generateOrderNumber(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString().slice(-4);
  return `SKH-${stamp}${rand}`;
}

export async function GET(request: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ orders: [] });
  }

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const isAdmin = (session.user as { role?: string }).role === 'admin';
  const scope = request.nextUrl.searchParams.get('scope');
  const db = getDb();

  const orderRows =
    isAdmin && scope === 'all'
      ? await db.select().from(orders).orderBy(desc(orders.createdAt))
      : await db
          .select()
          .from(orders)
          .where(eq(orders.userId, session.user.id))
          .orderBy(desc(orders.createdAt));

  if (orderRows.length === 0) {
    return NextResponse.json({ orders: [] });
  }

  const ids = orderRows.map((o) => o.id);
  const itemsRows = await db
    .select()
    .from(orderItems)
    .where(inArray(orderItems.orderId, ids));

  const itemsByOrder = new Map<number, typeof itemsRows>();
  for (const item of itemsRows) {
    const list = itemsByOrder.get(item.orderId) ?? [];
    list.push(item);
    itemsByOrder.set(item.orderId, list);
  }

  const hydrated = orderRows.map((o) => ({
    ...o,
    items: itemsByOrder.get(o.id) ?? [],
  }));

  return NextResponse.json({ orders: hydrated });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const customerName = String(body.customerName || '').trim();
    const customerEmail = String(body.customerEmail || '').trim().toLowerCase();
    const customerPhone = String(body.customerPhone || '').trim();
    const deliveryLocation = String(body.deliveryLocation || '').trim();
    const deliveryNote = String(body.deliveryNote || '').trim();
    const paymentMethod =
      body.paymentMethod === 'paystack' ? 'paystack' : 'whatsapp';
    const requestedItems: { productId: number; quantity: number }[] =
      Array.isArray(body.items) ? body.items : [];

    if (!customerName || !deliveryLocation || requestedItems.length === 0) {
      return NextResponse.json(
        { error: 'Customer name, delivery location, and at least one item are required.' },
        { status: 400 }
      );
    }

    if (paymentMethod === 'paystack' && !customerEmail) {
      return NextResponse.json(
        { error: 'Email address is required for Paystack M-Pesa / Card checkout.' },
        { status: 400 }
      );
    }

    const catalog = await getAllProducts();
    const catalogMap = new Map(catalog.map((p) => [p.id, p]));

    const lineItems = requestedItems
      .map((reqItem) => {
        const product = catalogMap.get(Number(reqItem.productId));
        const qty = Math.max(1, Math.min(99, Math.floor(Number(reqItem.quantity) || 1)));
        if (!product) return null;
        return {
          productId: product.id,
          productName: product.name,
          productImage: product.image,
          unitPrice: product.price,
          quantity: qty,
          lineTotal: product.price * qty,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (lineItems.length === 0) {
      return NextResponse.json(
        { error: 'None of the requested products could be found.' },
        { status: 400 }
      );
    }

    const totalAmount = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const orderNumber = generateOrderNumber();
    const session = await getServerSession();
    const finalEmail = customerEmail || session?.user?.email || 'guest@sokohub.co.ke';

    let savedOrderId: number | null = null;
    if (isDatabaseConfigured()) {
      const db = getDb();
      const [createdOrder] = await db
        .insert(orders)
        .values({
          orderNumber,
          userId: session?.user?.id ?? null,
          customerName,
          customerEmail: finalEmail,
          customerPhone: customerPhone || null,
          deliveryLocation,
          deliveryNote: deliveryNote || null,
          paymentMethod,
          paymentStatus: 'pending',
          orderStatus: 'pending',
          totalAmount,
          paystackReference: paymentMethod === 'paystack' ? orderNumber : null,
        })
        .returning();

      savedOrderId = createdOrder.id;

      await db.insert(orderItems).values(
        lineItems.map((item) => ({
          orderId: createdOrder.id,
          productId: item.productId,
          productName: item.productName,
          productImage: item.productImage,
          unitPrice: item.unitPrice,
          quantity: item.quantity,
          lineTotal: item.lineTotal,
        }))
      );
    }

    // Initialize Paystack transaction if requested
    let authorizationUrl: string | null = null;
    if (paymentMethod === 'paystack') {
      const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
      if (!paystackSecret) {
        return NextResponse.json(
          {
            error:
              'Paystack is not yet configured on this server. Please add PAYSTACK_SECRET_KEY in Vercel environment variables or use WhatsApp Checkout.',
          },
          { status: 503 }
        );
      }

      const origin =
        request.headers.get('origin') ||
        process.env.BETTER_AUTH_URL ||
        'http://localhost:3000';

      const paystackRes = await fetch(
        'https://api.paystack.co/transaction/initialize',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${paystackSecret}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: finalEmail,
            amount: totalAmount * 100, // Paystack expects kobo / cents (KES * 100)
            currency: 'KES',
            reference: orderNumber,
            callback_url: `${origin}/dashboard?order=${encodeURIComponent(orderNumber)}`,
            metadata: {
              orderNumber,
              customerName,
              deliveryLocation,
            },
          }),
        }
      );

      const paystackData = await paystackRes.json();
      if (!paystackRes.ok || !paystackData?.status) {
        return NextResponse.json(
          {
            error:
              paystackData?.message ||
              'Failed to initialize Paystack checkout.',
          },
          { status: 502 }
        );
      }
      authorizationUrl = paystackData.data.authorization_url;
    }

    // Fire emails asynchronously (non-blocking) for WhatsApp orders
    if (paymentMethod === 'whatsapp') {
      const emailPayload = {
        orderNumber,
        customerName,
        customerEmail: finalEmail,
        deliveryLocation,
        deliveryNote,
        paymentMethod,
        paymentStatus: 'pending',
        totalAmount,
        items: lineItems,
      };
      await Promise.allSettled([
        finalEmail !== 'guest@sokohub.co.ke'
          ? sendOrderConfirmationEmail(emailPayload)
          : Promise.resolve(),
        sendAdminOrderAlertEmail(emailPayload),
      ]);
    }

    return NextResponse.json(
      {
        orderId: savedOrderId,
        orderNumber,
        totalAmount,
        authorizationUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/orders]', err);
    return NextResponse.json(
      { error: 'Failed to create order.' },
      { status: 500 }
    );
  }
}
