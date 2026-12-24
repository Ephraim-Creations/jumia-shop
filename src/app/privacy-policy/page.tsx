import type { Metadata } from 'next';
import Link from 'next/link';
import { SUPPORT_EMAIL } from '@/data/products';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read how SokoHub handles your browsing data, shopping cart, and order information.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-[920px] px-4 py-8 pb-16 sm:px-6">
      <article className="rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:p-10">
        <p className="text-[11px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
          Legal
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#313133]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-[#75757a]">
          Last updated: December 2026
        </p>

        <div className="mt-7 space-y-6 text-sm leading-relaxed text-[#4f4f54]">
          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              1. Overview
            </h2>
            <p className="mt-2">
              At SokoHub, we respect your privacy and keep data collection to a
              minimum. This policy explains what information is used when you
              browse our online storefront, save items to your cart, or place an
              order via WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              2. Information We Collect
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Local Cart Storage:</strong> Items you add to your
                shopping cart are stored locally in your browser&apos;s{' '}
                <code>localStorage</code> so your picks stay saved as you move
                between pages.
              </li>
              <li>
                <strong>Order &amp; Delivery Details:</strong> When you check
                out via WhatsApp, the name, delivery town, optional landmark
                note, and itemized cart summary you provide are used solely to
                confirm and deliver your order.
              </li>
              <li>
                <strong>Contact Inquiries:</strong> Any message you send through
                our email or WhatsApp support channel is used only to respond to
                your request.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              3. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use the details you share with us to confirm product
              availability, coordinate rider or courier delivery within Kenya,
              and provide customer support. We never sell, rent, or trade your
              personal details to third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              4. Third-Party Services
            </h2>
            <p className="mt-2">
              When you choose to complete an order or chat with us via WhatsApp,
              your conversation takes place on WhatsApp and is governed by
              WhatsApp&apos;s own privacy policy and encryption standards.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#313133]">
              5. Your Choices &amp; Contact
            </h2>
            <p className="mt-2">
              You can clear your saved shopping cart at any time by removing
              items in the cart drawer or clearing your browser storage. If you
              have questions about this policy, email us at{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-[#bc5d00] hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>{' '}
              or visit our{' '}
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
