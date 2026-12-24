import type { Metadata } from 'next';
import Link from 'next/link';
import { SUPPORT_EMAIL } from '@/data/products';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Review SokoHub’s terms of service covering orders, KSh pricing, delivery across Kenya, and returns.',
};

export default function TermsOfServicePage() {
  return (
    <main className="mx-auto max-w-[920px] px-4 py-8 pb-16 sm:px-6">
      <article className="rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:p-10">
        <p className="text-[11px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
          Legal
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#313133]">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-[#75757a]">
          Last updated: December 2026
        </p>

        <div className="mt-7 space-y-6 text-sm leading-relaxed text-[#4f4f54]">
          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              1. Orders &amp; Pricing
            </h2>
            <p className="mt-2">
              All product prices on SokoHub are listed in Kenyan Shillings
              (KSh). Submitting a cart through our WhatsApp checkout initiates
              an order request; your order is confirmed once our team verifies
              stock availability and delivery details with you directly on
              WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              2. Delivery Across Kenya
            </h2>
            <p className="mt-2">
              We deliver within Nairobi, surrounding counties, and major towns
              across Kenya via riders and trusted courier partners. Estimated
              delivery times and any applicable delivery fees are communicated
              clearly before dispatch. Please ensure your delivery town and
              landmark details are accurate to avoid delays.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              3. Returns &amp; Exchanges
            </h2>
            <p className="mt-2">
              If an item arrives damaged, defective, or different from what you
              ordered, please reach out within <strong>7 days</strong> of
              delivery via WhatsApp or email. Items returned for exchange or
              refund should be unused and in their original packaging.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              4. Product Descriptions &amp; Availability
            </h2>
            <p className="mt-2">
              We take care to keep product descriptions, photos, and promotional
              discounts accurate. In the rare event an item goes out of stock or
              a pricing error occurs, we will notify you promptly and offer an
              alternative or cancellation at no cost.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              5. Questions
            </h2>
            <p className="mt-2">
              For any questions regarding these terms, contact us at{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-[#bc5d00] hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>{' '}
              or via our{' '}
              <Link
                href="/contact"
                className="font-semibold text-[#bc5d00] hover:underline"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
