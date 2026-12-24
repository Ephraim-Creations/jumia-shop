import Link from 'next/link';
import { SUPPORT_EMAIL, WHATSAPP_DISPLAY } from '@/data/products';
import { buildWhatsAppInquiryUrl } from '@/lib/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#282828] text-[#eeeeee]">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand column */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-[21px] font-extrabold text-white"
          >
            <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-[#f68b1e] text-[20px] text-white">
              S
            </span>
            <span>
              Soko<span className="text-[#f68b1e]">Hub</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-[#aaaaaa]">
            Everyday finds, made easy. Curated electronics, fashion, home
            essentials, and more delivered across Kenya.
          </p>
        </div>

        {/* Store links */}
        <div className="flex flex-col gap-2.5 text-sm">
          <strong className="font-display text-sm font-bold text-white">
            Explore
          </strong>
          <Link href="/" className="text-[#cccccc] transition hover:text-[#ffb75e]">
            Home
          </Link>
          <Link href="/shop" className="text-[#cccccc] transition hover:text-[#ffb75e]">
            Shop All Products
          </Link>
          <Link href="/about" className="text-[#cccccc] transition hover:text-[#ffb75e]">
            About SokoHub
          </Link>
          <Link href="/contact" className="text-[#cccccc] transition hover:text-[#ffb75e]">
            Contact Us
          </Link>
        </div>

        {/* Policies */}
        <div className="flex flex-col gap-2.5 text-sm">
          <strong className="font-display text-sm font-bold text-white">
            Customer Care
          </strong>
          <Link
            href="/privacy-policy"
            className="text-[#cccccc] transition hover:text-[#ffb75e]"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="text-[#cccccc] transition hover:text-[#ffb75e]"
          >
            Terms of Service
          </Link>
          <a
            href={buildWhatsAppInquiryUrl(
              'Hello SokoHub, I have a question about an order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#cccccc] transition hover:text-[#ffb75e]"
          >
            Order on WhatsApp
          </a>
        </div>

        {/* Contact details */}
        <div className="flex flex-col gap-2 text-sm">
          <strong className="font-display text-sm font-bold text-white">
            Need a hand?
          </strong>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-[#ffb75e] transition hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
          <a
            href={buildWhatsAppInquiryUrl('Hello SokoHub, I need assistance.')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#cccccc] transition hover:text-[#ffb75e]"
          >
            WhatsApp: {WHATSAPP_DISPLAY}
          </a>
          <span className="text-xs text-[#aaaaaa]">Mon–Sat, 8:00am – 6:00pm EAT</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 border-t border-[#454545] px-6 py-4 text-xs text-[#999999] sm:flex-row">
        <span>© {currentYear} SokoHub. All rights reserved.</span>
        <span>Kenya · Prices in KSh</span>
      </div>
    </footer>
  );
}
