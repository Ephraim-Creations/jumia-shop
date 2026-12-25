'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatPrice } from '@/data/products';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { useSession } from '@/lib/auth-client';
import { useCart } from './CartProvider';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { data: session } = useSession();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState<'whatsapp' | 'paystack' | null>(
    null
  );

  // Pre-fill from logged-in user session
  useEffect(() => {
    if (session?.user) {
      if (!customerName && session.user.name) {
        setCustomerName(session.user.name);
      }
      if (!customerEmail && session.user.email) {
        setCustomerEmail(session.user.email);
      }
      const defaultLoc = (session.user as { defaultLocation?: string })
        .defaultLocation;
      if (!deliveryLocation && defaultLoc) {
        setDeliveryLocation(defaultLoc);
      }
    }
  }, [session, customerName, customerEmail, deliveryLocation]);

  const submitOrder = async (method: 'whatsapp' | 'paystack') => {
    setError('');
    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    if (!customerName.trim() || !deliveryLocation.trim()) {
      setError('Please enter your full name and delivery location to continue.');
      return;
    }
    if (method === 'paystack' && !customerEmail.trim()) {
      setError('Please enter your email address for M-Pesa / Card receipt.');
      return;
    }

    setSubmitting(method);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          deliveryLocation: deliveryLocation.trim(),
          deliveryNote: deliveryNote.trim(),
          paymentMethod: method,
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Could not process your order.');
        setSubmitting(null);
        return;
      }

      if (method === 'paystack' && data.authorizationUrl) {
        clearCart();
        window.location.href = data.authorizationUrl;
        return;
      }

      // WhatsApp checkout — open pre-filled WhatsApp message with Order Number
      const noteWithOrder = [
        data.orderNumber ? `Order Ref: ${data.orderNumber}` : '',
        deliveryNote.trim(),
      ]
        .filter(Boolean)
        .join(' | ');

      const url = buildWhatsAppOrderUrl(items, {
        name: customerName.trim(),
        location: deliveryLocation.trim(),
        note: noteWithOrder,
      });

      clearCart();
      window.open(url, '_blank', 'noopener,noreferrer');
      closeCart();
    } catch {
      // Fallback: if API fails on WhatsApp, still allow direct WhatsApp order
      if (method === 'whatsapp') {
        const url = buildWhatsAppOrderUrl(items, {
          name: customerName.trim(),
          location: deliveryLocation.trim(),
          note: deliveryNote.trim(),
        });
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        setError('Unable to reach checkout server. Please try again.');
      }
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-[#151518]/50 transition-opacity duration-200 ${
          isOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Slide-over drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 z-50 flex h-dvh w-full max-w-[460px] flex-col bg-white shadow-[0_12px_35px_rgba(32,32,36,0.16)] transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e6e6e8] px-5 py-4">
          <div>
            <p className="text-[10px] font-bold tracking-[1px] text-[#99999d] uppercase">
              Your picks
            </p>
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-bold text-[#313133]"
            >
              Shopping cart{' '}
              {itemCount > 0 && (
                <span className="font-sans text-xs font-medium text-[#88888d]">
                  ({itemCount})
                </span>
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full bg-[#f2f2f3] text-[#4f4f52] transition hover:bg-[#e5e5e7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-[#f5f5f6] text-[#c4c4c8]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#313133]">
                Your cart is waiting
              </h3>
              <p className="mt-1 max-w-xs text-xs text-[#75757a]">
                Add something you love from our catalog and it will appear here.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-5 inline-flex items-center justify-center rounded-[4px] border border-[#dedee1] bg-white px-5 py-2.5 text-xs font-bold text-[#313133] transition hover:border-[#f68b1e] hover:text-[#b85a00]"
              >
                Keep shopping
              </Link>
            </div>
          ) : (
            <>
              {/* Cart items list */}
              <div className="divide-y divide-[#eeeeee] px-5">
                {items.map(({ product, quantity }) => (
                  <article
                    key={product.id}
                    className="grid grid-cols-[68px_minmax(0,1fr)_auto] gap-3 py-4"
                  >
                    <Link
                      href={`/product/${product.id}`}
                      onClick={closeCart}
                      className="relative h-[68px] w-[68px] overflow-hidden rounded-[4px] bg-[#f4f4f4]"
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="68px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0">
                      <Link
                        href={`/product/${product.id}`}
                        onClick={closeCart}
                        className="line-clamp-2 text-xs font-semibold text-[#313133] hover:text-[#f68b1e]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-[11px] text-[#75757a]">
                        {formatPrice(product.price)} each
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="grid h-6 w-6 place-items-center rounded-[3px] border border-[#dddddd] bg-white text-[#313133] hover:border-[#f68b1e]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <output className="min-w-[18px] text-center text-xs font-semibold">
                          {quantity}
                        </output>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="grid h-6 w-6 place-items-center rounded-[3px] border border-[#dddddd] bg-white text-[#313133] hover:border-[#f68b1e]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-[#88888d] transition hover:text-[#dc4b36]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <span className="whitespace-nowrap text-xs font-bold text-[#313133]">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {/* Dual Checkout Area */}
              <div className="mt-auto border-t border-[#e6e6e8] bg-[#fafafa] px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#515156]">Subtotal</span>
                  <strong className="font-display text-base font-extrabold text-[#313133]">
                    {formatPrice(subtotal)}
                  </strong>
                </div>
                <p className="mt-1 mb-3 text-[11px] text-[#88888d]">
                  Orders are saved to your account &amp; emailed automatically.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitOrder('whatsapp');
                  }}
                  noValidate
                  className="space-y-2.5"
                >
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="mb-1 block text-[11px] font-bold text-[#313133]"
                    >
                      Customer name <span className="text-[#dc4b36]">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-[4px] border border-[#dddddd] bg-white px-3 py-2 text-xs text-[#313133] outline-none transition focus:border-[#f68b1e]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="mb-1 block text-[11px] font-bold text-[#313133]"
                    >
                      Email for receipt{' '}
                      <span className="font-normal text-[#88888d]">
                        (required for M-Pesa / Card)
                      </span>
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      autoComplete="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-[4px] border border-[#dddddd] bg-white px-3 py-2 text-xs text-[#313133] outline-none transition focus:border-[#f68b1e]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-location"
                      className="mb-1 block text-[11px] font-bold text-[#313133]"
                    >
                      Delivery location / town{' '}
                      <span className="text-[#dc4b36]">*</span>
                    </label>
                    <input
                      id="checkout-location"
                      type="text"
                      required
                      autoComplete="address-level2"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="e.g. Nairobi CBD, Thika, Embu"
                      className="w-full rounded-[4px] border border-[#dddddd] bg-white px-3 py-2 text-xs text-[#313133] outline-none transition focus:border-[#f68b1e]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-note"
                      className="mb-1 block text-[11px] font-bold text-[#313133]"
                    >
                      Delivery note{' '}
                      <span className="font-normal text-[#88888d]">
                        Optional
                      </span>
                    </label>
                    <textarea
                      id="checkout-note"
                      rows={2}
                      value={deliveryNote}
                      onChange={(e) => setDeliveryNote(e.target.value)}
                      placeholder="Landmark or any helpful details"
                      className="w-full resize-none rounded-[4px] border border-[#dddddd] bg-white px-3 py-2 text-xs text-[#313133] outline-none transition focus:border-[#f68b1e]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#b42318]">
                      {error}
                    </p>
                  )}

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      disabled={submitting !== null}
                      onClick={() => submitOrder('paystack')}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-[5px] bg-[#2638b8] text-xs font-bold text-white transition hover:bg-[#1d2c96] disabled:opacity-60"
                    >
                      <CreditCard className="h-4 w-4" aria-hidden="true" />
                      {submitting === 'paystack'
                        ? 'Starting M-Pesa / Card...'
                        : 'Pay with M-Pesa / Card (Paystack)'}
                    </button>

                    <button
                      type="submit"
                      disabled={submitting !== null}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[#25d366] text-xs font-bold text-[#14341e] transition hover:brightness-95 disabled:opacity-60"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {submitting === 'whatsapp'
                        ? 'Saving order...'
                        : 'Checkout via WhatsApp'}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
