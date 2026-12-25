import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { desc, eq, inArray } from 'drizzle-orm';
import { getServerSession } from '@/lib/auth';
import { getDb, isDatabaseConfigured } from '@/db';
import { orderItems, orders, user as userTable } from '@/db/schema';
import { CustomerDashboardClient } from '@/components/CustomerDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'My Dashboard',
  description: 'View your SokoHub orders and manage your account details.',
};

export default async function DashboardPage() {
  const session = await getServerSession();
  if (!session) {
    redirect('/login?next=/dashboard');
  }

  let profile = {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    emailVerified: Boolean(session.user.emailVerified),
    role: (session.user as { role?: string }).role || 'customer',
    phone: '',
    defaultLocation: '',
  };

  let hydratedOrders: {
    id: number;
    orderNumber: string;
    customerName: string;
    deliveryLocation: string;
    paymentMethod: string;
    paymentStatus: string;
    orderStatus: string;
    totalAmount: number;
    createdAt: string;
    items: {
      id: number;
      productName: string;
      quantity: number;
      unitPrice: number;
      lineTotal: number;
    }[];
  }[] = [];

  if (isDatabaseConfigured()) {
    const db = getDb();
    const [dbUser] = await db
      .select()
      .from(userTable)
      .where(eq(userTable.id, session.user.id))
      .limit(1);

    if (dbUser) {
      profile = {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        emailVerified: dbUser.emailVerified,
        role: dbUser.role,
        phone: dbUser.phone || '',
        defaultLocation: dbUser.defaultLocation || '',
      };
    }

    const orderRows = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, session.user.id))
      .orderBy(desc(orders.createdAt));

    if (orderRows.length > 0) {
      const itemsRows = await db
        .select()
        .from(orderItems)
        .where(
          inArray(
            orderItems.orderId,
            orderRows.map((o) => o.id)
          )
        );

      const itemsMap = new Map<number, typeof itemsRows>();
      for (const item of itemsRows) {
        const list = itemsMap.get(item.orderId) ?? [];
        list.push(item);
        itemsMap.set(item.orderId, list);
      }

      hydratedOrders = orderRows.map((o) => ({
        id: o.id,
        orderNumber: o.orderNumber,
        customerName: o.customerName,
        deliveryLocation: o.deliveryLocation,
        paymentMethod: o.paymentMethod,
        paymentStatus: o.paymentStatus,
        orderStatus: o.orderStatus,
        totalAmount: o.totalAmount,
        createdAt: o.createdAt.toISOString(),
        items: (itemsMap.get(o.id) ?? []).map((i) => ({
          id: i.id,
          productId: i.productId,
          productName: i.productName,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
          lineTotal: i.lineTotal,
        })),
      }));
    }
  }

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-6 pb-16 sm:px-6">
      <CustomerDashboardClient user={profile} orders={hydratedOrders} />
    </main>
  );
}
