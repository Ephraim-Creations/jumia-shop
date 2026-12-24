'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  LogOut,
  Mail,
  Package,
  Shield,
  User as UserIcon,
} from 'lucide-react';
import { formatPrice } from '@/data/products';
import { authClient, signOut } from '@/lib/auth-client';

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

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-[#fff4e8] text-[#bc5d00]',
  confirmed: 'bg-[#e8f4fd] text-[#175cd3]',
  shipped: 'bg-[#f4f0ff] text-[#5925dc]',
  delivered: 'bg-[#edf8ef] text-[#27703a]',
  cancelled: 'bg-[#fef3f2] text-[#b42318]',
};

export function CustomerDashboardClient({
  user,
  orders,
}: CustomerDashboardProps) {
  const router = useRouter();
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

  const handleResendVerification = async () => {
    setResending(true);
    setResendMessage('');
    try {
      const res = await authClient.sendVerificationEmail({
        email: user.email,
        callbackURL: '/verify-email',
      });
      if (res.error) {
        setResendMessage(res.error.message || 'Could not send verification email.');
      } else {
        setResendMessage('Confirmation email sent! Please check your inbox.');
      }
    } catch {
      setResendMessage('Unable to send email right now.');
    } finally {
      setResending(false);
    }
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
      {/* Header card */}
      <section className="flex flex-col justify-between gap-4 rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
            My Account
          </p>
          <h1 className="mt-0.5 font-display text-2xl font-extrabold text-[#313133]">
            Hello, {user.name}
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#75757a]">
            <span>{user.email}</span>
            {user.emailVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#edf8ef] px-2 py-0.5 font-semibold text-[#27703a]">
                <CheckCircle2 className="h-3 w-3" /> Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e8] px-2 py-0.5 font-semibold text-[#bc5d00]">
                <AlertCircle className="h-3 w-3" /> Email unverified
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {user.role === 'admin' && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#282522] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#3f3a35]"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#dedee1] bg-white px-4 py-2 text-xs font-bold text-[#313133] transition hover:border-[#dc4b36] hover:text-[#dc4b36]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </section>

      {/* Unverified email banner */}
      {!user.emailVerified && (
        <div className="flex flex-col justify-between gap-3 rounded-[6px] border border-[#f5c88c] bg-[#fff8ef] p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#bc5d00]" />
            <div>
              <p className="text-xs font-bold text-[#7c3d00]">
                Confirm your email address
              </p>
              <p className="text-xs text-[#9a571b]">
                Verify <strong>{user.email}</strong> to ensure uninterrupted
                order receipts and account recovery.
              </p>
              {resendMessage && (
                <p className="mt-1 text-xs font-semibold text-[#27703a]">
                  {resendMessage}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleResendVerification}
            disabled={resending}
            className="shrink-0 rounded-[4px] bg-[#f68b1e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#e07b15] disabled:opacity-60"
          >
            {resending ? 'Sending...' : 'Resend Confirmation Email'}
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#e6e6e8]">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-bold transition ${
            activeTab === 'orders'
              ? 'border-[#f68b1e] text-[#bc5d00]'
              : 'border-transparent text-[#66666b] hover:text-[#313133]'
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
              ? 'border-[#f68b1e] text-[#bc5d00]'
              : 'border-transparent text-[#66666b] hover:text-[#313133]'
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
            <div className="rounded-[6px] bg-white p-10 text-center shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
              <Package className="mx-auto h-10 w-10 text-[#c4c4c8]" />
              <h2 className="mt-3 font-display text-lg font-bold text-[#313133]">
                No orders yet
              </h2>
              <p className="mt-1 text-xs text-[#75757a]">
                When you place an order on SokoHub, it will appear right here
                with live status tracking.
              </p>
              <Link
                href="/shop"
                className="mt-4 inline-block rounded-[4px] bg-[#f68b1e] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e07b15]"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            orders.map((order) => (
              <article
                key={order.id}
                className="rounded-[6px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eeeeee] pb-3">
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#313133]">
                      Order {order.orderNumber}
                    </p>
                    <p className="text-xs text-[#75757a]">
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
                        'bg-[#f1f1f2] text-[#515156]'
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                    <strong className="font-display text-base font-extrabold text-[#313133]">
                      {formatPrice(order.totalAmount)}
                    </strong>
                  </div>
                </div>

                <ul className="mt-3 divide-y divide-[#f5f5f6] text-xs">
                  {order.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between py-2"
                    >
                      <span className="text-[#313133]">
                        {item.productName}{' '}
                        <span className="text-[#75757a]">× {item.quantity}</span>
                      </span>
                      <span className="font-semibold text-[#313133]">
                        {formatPrice(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))
          )}
        </section>
      ) : (
        <section className="max-w-xl rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
          <h2 className="font-display text-lg font-bold text-[#313133]">
            Delivery &amp; Profile Details
          </h2>
          <p className="mt-1 text-xs text-[#75757a]">
            Save your default Kenya delivery location so checkout is pre-filled.
          </p>

          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="prof-name"
                className="mb-1 block text-xs font-bold text-[#313133]"
              >
                Full name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2 text-sm outline-none focus:border-[#f68b1e] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="prof-phone"
                className="mb-1 block text-xs font-bold text-[#313133]"
              >
                Phone / M-Pesa number
              </label>
              <input
                id="prof-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0712 345 678"
                className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2 text-sm outline-none focus:border-[#f68b1e] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="prof-location"
                className="mb-1 block text-xs font-bold text-[#313133]"
              >
                Default delivery town / location
              </label>
              <input
                id="prof-location"
                type="text"
                value={defaultLocation}
                onChange={(e) => setDefaultLocation(e.target.value)}
                placeholder="e.g. Nairobi CBD, Thika, Embu"
                className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2 text-sm outline-none focus:border-[#f68b1e] focus:bg-white"
              />
            </div>

            {profileMessage && (
              <p className="text-xs font-semibold text-[#27703a]">
                {profileMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-[4px] bg-[#f68b1e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07b15] disabled:opacity-60"
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>

              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-[#bc5d00] hover:underline"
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
