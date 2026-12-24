import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'About SokoHub',
  description:
    'Learn about SokoHub — Kenya’s everyday online store for thoughtfully picked electronics, fashion, home essentials, and more.',
};

const HIGHLIGHTS = [
  {
    icon: PackageCheck,
    title: 'Thoughtfully Curated',
    description:
      'Every product in our catalog is selected for everyday reliability, fair value, and practical quality — no endless clutter.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery Across Kenya',
    description:
      'Same-day rider dispatch within Nairobi & Kiambu, plus dependable next-day courier and parcel delivery to major towns countrywide.',
  },
  {
    icon: MessageCircle,
    title: 'Human Support on WhatsApp',
    description:
      'Confirm delivery timelines, ask about sizing or specs, and place your order directly with a real person on WhatsApp.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent KSh Pricing',
    description:
      'Clear prices in Kenyan Shillings with upfront savings and delivery fees confirmed before dispatch.',
  },
];

const DELIVERY_ZONES = [
  'Nairobi CBD & Estates (Same-day)',
  'Thika, Ruiru, Juja & Kiambu',
  'Embu, Meru & Nyeri',
  'Mombasa & Coastal Towns',
  'Nakuru, Naivasha & Eldoret',
  'Kisumu, Kakamega & Western',
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[1320px] px-4 py-6 pb-16 sm:px-6">
      {/* Hero Banner */}
      <section className="overflow-hidden rounded-[6px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
        <div className="bg-gradient-to-r from-[#fff4e8] via-[#fae3c9] to-[#fff4e8] px-6 py-10 sm:px-10 sm:py-14">
          <p className="text-[11px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
            About SokoHub
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-3xl font-extrabold text-[#282522] sm:text-4xl">
            Everyday finds, made easy for shoppers across Kenya.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5d5145] sm:text-base">
            SokoHub started with a simple idea: online shopping in Kenya should
            feel effortless, honest, and fast. Whether you&apos;re upgrading
            your desk setup, refreshing your wardrobe, or picking up a kitchen
            essential, we bring dependable products straight to your doorstep at
            honest KSh prices.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#f68b1e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07b15] sm:text-sm"
            >
              Browse the catalog
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppInquiryUrl(
                'Hello SokoHub, I would like to learn more about your products and delivery.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#282522] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#3e3a36] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Why shop with SokoHub */}
        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[4px] border border-[#ececee] bg-[#fafafa] p-5"
              >
                <div className="grid h-10 w-10 place-items-center rounded-[8px] bg-[#fff0df] text-[#f68b1e]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-base font-bold text-[#313133]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#66666b]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Delivery across Kenya */}
      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:p-8">
          <div className="flex items-center gap-2 text-[#f68b1e]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wider uppercase">
              Delivery Coverage
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#313133]">
            Delivering across Kenya
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5c5c61]">
            From Nairobi CBD and surrounding satellite towns to upcountry
            counties, we coordinate fast dispatch through trusted riders and
            nationwide parcel couriers. Delivery fees are always confirmed
            upfront on WhatsApp before your package leaves our store.
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DELIVERY_ZONES.map((zone) => (
              <li
                key={zone}
                className="flex items-center gap-2 text-xs font-medium text-[#313133] sm:text-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#27703a]"
                  aria-hidden="true"
                />
                <span>{zone}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* How ordering works */}
        <div className="rounded-[6px] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:p-8">
          <p className="text-xs font-bold tracking-wider text-[#f68b1e] uppercase">
            Simple & Reliable
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#313133]">
            How ordering on SokoHub works
          </h2>
          <ol className="mt-5 space-y-4">
            {[
              {
                step: '01',
                title: 'Pick your items',
                detail:
                  'Explore our electronics, fashion, home & living, phones, and beauty essentials and add them to your cart.',
              },
              {
                step: '02',
                title: 'Send your order on WhatsApp',
                detail:
                  'Open your cart, enter your name and delivery town, and tap Checkout via WhatsApp to send a pre-filled itemized order.',
              },
              {
                step: '03',
                title: 'Fast confirmation & dispatch',
                detail:
                  'Our team confirms stock, delivery timing, and any courier fee right in chat before dispatching your order.',
              },
            ].map((item) => (
              <li key={item.step} className="flex gap-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fff0df] font-display text-xs font-extrabold text-[#bc5d00]">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#313133]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#66666b]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
