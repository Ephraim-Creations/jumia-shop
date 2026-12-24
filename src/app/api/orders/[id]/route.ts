import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '@/db';
import { orders } from '@/db/schema';
import { getServerSession } from '@/lib/auth';

const ALLOWED_ORDER_STATUSES = [
  'pending',
  'confirmed',
  'shipped',
  'delivered',
  'cancelled',
];

const ALLOWED_PAYMENT_STATUSES = ['pending', 'paid', 'failed'];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Database is not configured.' },
      { status: 503 }
    );
  }

  const session = await getServerSession();
  if (!session || (session.user as { role?: string }).role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const { id } = await context.params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return NextResponse.json({ error: 'Invalid order ID.' }, { status: 400 });
  }

  try {
    const body = await request.json();
    const updates: Partial<typeof orders.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (
      typeof body.orderStatus === 'string' &&
      ALLOWED_ORDER_STATUSES.includes(body.orderStatus)
    ) {
      updates.orderStatus = body.orderStatus;
    }

    if (
      typeof body.paymentStatus === 'string' &&
      ALLOWED_PAYMENT_STATUSES.includes(body.paymentStatus)
    ) {
      updates.paymentStatus = body.paymentStatus;
    }

    const db = getDb();
    const [updated] = await db
      .update(orders)
      .set(updates)
      .where(eq(orders.id, orderId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    return NextResponse.json({ order: updated });
  } catch (err) {
    console.error('[PATCH /api/orders/[id]]', err);
    return NextResponse.json(
      { error: 'Failed to update order.' },
      { status: 500 }
    );
  }
}
