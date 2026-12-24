import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SUPPORT_EMAIL, WHATSAPP_DISPLAY } from '@/data/products';
import { buildWhatsAppInquiryUrl } from '@/lib/whatsapp';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with SokoHub via WhatsApp, email, or our contact form. Serving customers across Kenya Monday to Saturday.',
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[1320px] px-4 py-6 pb-16 sm:px-6">
      <div className="mb-6">
        <p className="text-[11px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
          Customer Support
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#313133]">
          Contact SokoHub
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-[#66666b]">
          Have a question about an item, delivery timelines to your town, or an
          existing order? Reach out and we&apos;ll be glad to help.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Contact Details */}
        <section className="flex flex-col justify-between rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:p-8">
          <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#313133]">
              Direct Channels
            </h2>

            <div className="flex items-start gap-3.5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-[#fff0df] text-[#f68b1e]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#313133]">Email us</p>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm font-medium text-[#bc5d00] hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                <p className="text-xs text-[#75757a]">
                  We reply within one business day.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-[#fff0df] text-[#f68b1e]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#313133]">
                  Support hours
                </p>
                <p className="text-sm text-[#515156]">
                  Monday – Saturday, 8:00am – 6:00pm EAT
                </p>
                <p className="text-xs text-[#75757a]">
                  Closed on Sundays & public holidays
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-[#fff0df] text-[#f68b1e]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#313133]">Location</p>
                <p className="text-sm text-[#515156]">
                  Nairobi, Kenya · Delivering countrywide
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[6px] border border-[#e3f5e8] bg-[#f3fbf5] p-5">
            <p className="text-xs font-bold text-[#14341e]">
              Need the fastest response?
            </p>
            <p className="mt-1 text-xs text-[#2f5e34]">
              Message us directly on WhatsApp ({WHATSAPP_DISPLAY}) for instant
              product inquiries and order updates.
            </p>
            <a
              href={buildWhatsAppInquiryUrl(
                'Hello SokoHub, I have a question.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[4px] bg-[#25d366] px-4 text-xs font-bold text-[#14341e] transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat with us on WhatsApp
            </a>
          </div>
        </section>

        {/* Contact Form */}
        <section className="rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#313133]">
            Send us a message
          </h2>
          <p className="mt-1 mb-5 text-xs text-[#75757a] sm:text-sm">
            Fill out the form below and our team will get back to you as soon as
            possible.
          </p>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
