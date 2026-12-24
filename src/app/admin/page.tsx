import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { asc, desc, inArray } from 'drizzle-orm';
import { ShieldAlert } from 'lucide-react';
import { getServerSession } from '@/lib/auth';
import { getDb, isDatabaseConfigured } from '@/db';
import { orderItems, orders, products, user as userTable } from '@/db/schema';
import { AdminDashboardClient } from '@/components/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Manage SokoHub products, orders, and customers.',
};

export default async function AdminPage() {
  const session = await getServerSession();
  if (!session) {
    redirect('/login?next=/admin');
  }

  const role = (session.user as { role?: string }).role;
  if (role !== 'admin') {
    return (
      <main className="mx-auto max-w-[540px] px-4 py-16 text-center">
        <div className="rounded-[6px] bg-white p-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
          <ShieldAlert className="mx-auto h-12 w-12 text-[#dc4b36]" />
          <h1 className="mt-3 font-display text-2xl font-extrabold text-[#313133]">
            Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-[#66666b]">
            Your account (<strong>{session.user.email}</strong>) does not have
            administrator permissions. Sign in with the store{' '}
            <code>ADMIN_EMAIL</code> account to manage products and orders.
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-block rounded-[4px] bg-[#f68b1e] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e07b15]"
          >
            Go to My Dashboard
          </Link>
        </div>
      </main>
    );
  }

  let productRows: {
    id: number;
    name: string;
    category: string;
    price: number;
    oldPrice: number;
    discountBadge: string;
    rating: number;
    description: string;
    image: string;
    stock: number;
    isFlashSale: boolean;
  }[] = [];

  let hydratedOrders: {
    id: number;
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    deliveryLocation: string;
    deliveryNote: string | null;
    paymentMethod: string;
    paymentStatus: string;
    orderStatus: string;
    totalAmount: number;
    createdAt: string;
    items: {
      id: number;
      productName: string;
      quantity: number;
      lineTotal: number;
    }[];
  }[] = [];

  let customerRows: {
    id: string;
    name: string;
    email: string;
    role: string;
    emailVerified: boolean;
    defaultLocation: string | null;
    createdAt: string;
  }[] = [];

  if (isDatabaseConfigured()) {
    const db = getDb();
    const [allProducts, allOrders, allUsers] = await Promise.all([
      db.select().from(products).orderBy(asc(products.id)),
      db.select().from(orders).orderBy(desc(orders.createdAt)),
      db.select().from(userTable).orderBy(desc(userTable.createdAt)),
    ]);

    productRows = allProducts;

    const itemsRows =
      allOrders.length > 0
        ? await db
            .select()
            .from(orderItems)
            .where(
              inArray(
                orderItems.orderId,
                allOrders.map((o) => o.id)
              )
            )
        : [];

    const itemsMap = new Map<number, typeof itemsRows>();
    for (const item of itemsRows) {
      const list = itemsMap.get(item.orderId) ?? [];
      list.push(item);
      itemsMap.set(item.orderId, list);
    }

    hydratedOrders = allOrders.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      customerName: o.customerName,
      customerEmail: o.customerEmail,
      deliveryLocation: o.deliveryLocation,
      deliveryNote: o.deliveryNote,
      paymentMethod: o.paymentMethod,
      paymentStatus: o.paymentStatus,
      orderStatus: o.orderStatus,
      totalAmount: o.totalAmount,
      createdAt: o.createdAt.toISOString(),
      items: (itemsMap.get(o.id) ?? []).map((i) => ({
        id: i.id,
        productName: i.productName,
        quantity: i.quantity,
        lineTotal: i.lineTotal,
      })),
    }));

    customerRows = allUsers.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      emailVerified: u.emailVerified,
      defaultLocation: u.defaultLocation,
      createdAt: u.createdAt.toISOString(),
    }));
  }

  return (
    <main className="mx-auto max-w-[1320px] px-4 py-6 pb-16 sm:px-6">
      <AdminDashboardClient
        initialProducts={productRows}
        initialOrders={hydratedOrders}
        customers={customerRows}
      />
    </main>
  );
}
