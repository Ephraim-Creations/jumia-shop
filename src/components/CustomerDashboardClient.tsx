'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  LogOut,
  Mail,
  Package,
  RefreshCw,
  Shield,
  ShoppingBag,
  Truck,
  User as UserIcon,
} from 'lucide-react';
import { formatPrice } from '@/data/products';
import { authClient, signOut } from '@/lib/auth-client';
import { useCart } from './CartProvider';

interface DashboardOrder {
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
    productId?: number | null;
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[];
}

interface CustomerDashboardProps {
  user: {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    role: string;
    phone: string;
    defaultLocation: string;
  };
  orders: DashboardOrder[];
}

const STEPS = ['pending', 'confirmed', 'shipped', 'delivered'] as const;

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-[#fef3c7] text-[#b45309]',
  confirmed: 'bg-[#eef2ff] text-[#2638b8]',
  shipped: 'bg-[#e0f2fe] text-[#0369a1]',
  delivered: 'bg-[#e6f7f5] text-[#007a6d]',
  cancelled: 'bg-[#fef3f2] text-[#b42318]',
};

export function CustomerDashboardClient({
  user,
  orders,
}: CustomerDashboardProps) {
  const router = useRouter();
  const { addToCart, openCart } = useCart();
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');

  // Profile form state
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [defaultLocation, setDefaultLocation] = useState(user.defaultLocation);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');

  // Verification resend state
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');

  const totalSpent = useMemo(
    () =>
      orders
        .filter((o) => o.orderStatus !== 'cancelled')
        .reduce((sum, o) => sum + o.totalAmount, 0),
    [orders]
  );

  const activeDeliveries = useMemo(
    () =>
      orders.filter(
        (o) => o.orderStatus !== 'delivered' && o.orderStatus !== 'cancelled'
      ).length,
    [orders]
  );

  const handleResendVerification = async () => {
    setResending(true);
    setResendMessage('');
    try {
      const res = await authClient.sendVerificationEmail({
        email: user.email,
        callbackURL: '/verify-email',
      });
      if (res.error) {
        setResendMessage(
          res.error.message || 'Could not send verification email.'
        );
      } else {
        setResendMessage('Confirmation email sent! Please check your inbox.');
      }
    } catch {
      setResendMessage('Unable to send email right now.');
    } finally {
      setResending(false);
    }
  };

  const handleReorder = (order: DashboardOrder) => {
    for (const item of order.items) {
      if (item.productId) {
        addToCart(item.productId, item.quantity);
      }
    }
    openCart();
  };

  const handleSaveProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMessage('');
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, defaultLocation }),
      });
      const data = await res.json();
      if (!res.ok) {
        setProfileMessage(data.error || 'Could not update profile.');
      } else {
        setProfileMessage('Profile saved!');
        router.refresh();
      }
    } catch {
      setProfileMessage('Network error while saving profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <section className="flex flex-col justify-between gap-4 rounded-[8px] bg-gradient-to-r from-[#1b278c] via-[#2638b8] to-[#0f766e] p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-bold tracking-[1.4px] text-[#5eead4] uppercase">
            Customer Hub
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold">
            Welcome back, {user.name}
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-white/85">
            <span>{user.email}</span>
            {user.emailVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 font-semibold text-[#5eead4]">
                <CheckCircle2 className="h-3 w-3" /> Verified Account
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fef3c7] px-2.5 py-0.5 font-semibold text-[#b45309]">
                <AlertCircle className="h-3 w-3" /> Email unverified
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {user.role === 'admin' && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#0f172a] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1e293b]"
            >
              <Shield className="h-3.5 w-3.5 text-[#2dd4bf]" />
              Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-[5px] border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </section>

      {/* Account Stats Row */}
      <section className="grid grid-cols-3 gap-3">
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4">
          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <ShoppingBag className="h-4 w-4 text-[#2638b8]" />
            <span>Total Orders</span>
          </div>
          <p className="mt-1 font-display text-xl font-extrabold text-[#0f172a]">
            {orders.length}
          </p>
        </div>
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4">
          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <Truck className="h-4 w-4 text-[#00a896]" />
            <span>In Progress</span>
          </div>
          <p className="mt-1 font-display text-xl font-extrabold text-[#0f172a]">
            {activeDeliveries}
          </p>
        </div>
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4">
          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <Package className="h-4 w-4 text-[#2638b8]" />
            <span>Total Spent</span>
          </div>
          <p className="mt-1 font-display text-lg font-extrabold text-[#2638b8] sm:text-xl">
            {formatPrice(totalSpent)}
          </p>
        </div>
      </section>

      {/* Unverified email banner */}
      {!user.emailVerified && (
        <div className="flex flex-col justify-between gap-3 rounded-[8px] border border-[#fde68a] bg-[#fffbeb] p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
            <div>
              <p className="text-xs font-bold text-[#92400e]">
                Confirm your email address
              </p>
              <p className="text-xs text-[#b45309]">
                Verify <strong>{user.email}</strong> to ensure uninterrupted
                order receipts and account recovery.
              </p>
              {resendMessage && (
                <p className="mt-1 text-xs font-semibold text-[#007a6d]">
                  {resendMessage}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleResendVerification}
            disabled={resending}
            className="shrink-0 rounded-[5px] bg-[#2638b8] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1d2c96] disabled:opacity-60"
          >
            {resending ? 'Sending...' : 'Resend Confirmation Email'}
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#e2e8f0]">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-bold transition ${
            activeTab === 'orders'
              ? 'border-[#2638b8] text-[#2638b8]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          <Package className="h-4 w-4" />
          My Orders ({orders.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-bold transition ${
            activeTab === 'profile'
              ? 'border-[#2638b8] text-[#2638b8]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          <UserIcon className="h-4 w-4" />
          Profile &amp; Delivery
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'orders' ? (
        <section className="space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-10 text-center">
              <Package className="mx-auto h-10 w-10 text-[#94a3b8]" />
              <h2 className="mt-3 font-display text-lg font-bold text-[#0f172a]">
                No orders yet
              </h2>
              <p className="mt-1 text-xs text-[#64748b]">
                Explore TVs, fridges, bicycles, kitchen essentials, and fashion
                — your live order timeline will appear right here.
              </p>
              <Link
                href="/shop"
                className="mt-4 inline-block rounded-[5px] bg-[#2638b8] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1d2c96]"
              >
                Explore Catalog
              </Link>
            </div>
          ) : (
            orders.map((order) => {
              const stepIdx = STEPS.indexOf(
                order.orderStatus as (typeof STEPS)[number]
              );
              return (
                <article
                  key={order.id}
                  className="rounded-[8px] border border-[#e2e8f0] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f1f5f9] pb-3">
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#0f172a]">
                        Order {order.orderNumber}
                      </p>
                      <p className="text-xs text-[#64748b]">
                        {new Date(order.createdAt).toLocaleDateString('en-KE', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}{' '}
                        · {order.deliveryLocation} ·{' '}
                        {order.paymentMethod.toUpperCase()} ({order.paymentStatus})
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                          STATUS_BADGE[order.orderStatus] ||
                          'bg-[#f1f5f9] text-[#475569]'
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                      <strong className="font-display text-base font-extrabold text-[#2638b8]">
                        {formatPrice(order.totalAmount)}
                      </strong>
                    </div>
                  </div>

                  {/* Visual Progress Stepper */}
                  {order.orderStatus !== 'cancelled' && (
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {STEPS.map((st, idx) => {
                        const completed = idx <= stepIdx;
                        return (
                          <div key={st} className="text-center">
                            <div
                              className={`h-1.5 rounded-full ${
                                completed ? 'bg-[#00a896]' : 'bg-[#e2e8f0]'
                              }`}
                            />
                            <p
                              className={`mt-1 text-[10px] font-bold capitalize ${
                                completed ? 'text-[#007a6d]' : 'text-[#94a3b8]'
                              }`}
                            >
                              {st}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <ul className="mt-3 divide-y divide-[#f8fafc] text-xs">
                    {order.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between py-2"
                      >
                        <span className="text-[#0f172a]">
                          {item.productName}{' '}
                          <span className="text-[#64748b]">× {item.quantity}</span>
                        </span>
                        <span className="font-semibold text-[#0f172a]">
                          {formatPrice(item.lineTotal)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex justify-end border-t border-[#f1f5f9] pt-3">
                    <button
                      type="button"
                      onClick={() => handleReorder(order)}
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#cbd5e1] px-3 py-1.5 text-xs font-bold text-[#2638b8] transition hover:bg-[#eef2ff]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Reorder Items
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </section>
      ) : (
        <section className="max-w-xl rounded-[8px] border border-[#e2e8f0] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#0f172a]">
            Delivery &amp; Profile Details
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            Save your default Kenya delivery location so checkout is pre-filled.
          </p>

          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="prof-name"
                className="mb-1 block text-xs font-bold text-[#0f172a]"
              >
                Full name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-[5px] border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-2 text-sm outline-none focus:border-[#2638b8] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="prof-phone"
                className="mb-1 block text-xs font-bold text-[#0f172a]"
              >
                Phone / M-Pesa number
              </label>
              <input
                id="prof-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0712 345 678"
                className="w-full rounded-[5px] border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-2 text-sm outline-none focus:border-[#2638b8] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="prof-location"
                className="mb-1 block text-xs font-bold text-[#0f172a]"
              >
                Default delivery town / location
              </label>
              <input
                id="prof-location"
                type="text"
                value={defaultLocation}
                onChange={(e) => setDefaultLocation(e.target.value)}
                placeholder="e.g. Nairobi CBD, Thika, Embu"
                className="w-full rounded-[5px] border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-2 text-sm outline-none focus:border-[#2638b8] focus:bg-white"
              />
            </div>

            {profileMessage && (
              <p className="text-xs font-semibold text-[#007a6d]">
                {profileMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-[5px] bg-[#2638b8] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1d2c96] disabled:opacity-60"
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>

              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-[#2638b8] hover:underline"
              >
                Request Password Reset Email
              </Link>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
