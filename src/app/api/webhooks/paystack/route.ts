import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '@/db';
import { orderItems, orders } from '@/db/schema';
import {
  sendAdminOrderAlertEmail,
  sendOrderConfirmationEmail,
} from '@/lib/email';

export async function POST(request: NextRequest) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !isDatabaseConfigured()) {
    return NextResponse.json({ received: false }, { status: 503 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get('x-paystack-signature') || '';
  const expectedHash = crypto
    .createHmac('sha512', secret)
    .update(rawBody)
    .digest('hex');

  if (signature !== expectedHash) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    if (event.event === 'charge.success' && event.data?.reference) {
      const reference = String(event.data.reference);
      const db = getDb();

      const [updatedOrder] = await db
        .update(orders)
        .set({
          paymentStatus: 'paid',
          orderStatus: 'confirmed',
          updatedAt: new Date(),
        })
        .where(eq(orders.orderNumber, reference))
        .returning();

      if (updatedOrder) {
        const items = await db
          .select()
          .from(orderItems)
          .where(eq(orderItems.orderId, updatedOrder.id));

        const payload = {
          orderNumber: updatedOrder.orderNumber,
          customerName: updatedOrder.customerName,
          customerEmail: updatedOrder.customerEmail,
          deliveryLocation: updatedOrder.deliveryLocation,
          deliveryNote: updatedOrder.deliveryNote,
          paymentMethod: updatedOrder.paymentMethod,
          paymentStatus: 'paid',
          totalAmount: updatedOrder.totalAmount,
          items,
        };

        await Promise.allSettled([
          sendOrderConfirmationEmail(payload),
          sendAdminOrderAlertEmail(payload),
        ]);
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error('[POST /api/webhooks/paystack]', err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 });
  }
}
