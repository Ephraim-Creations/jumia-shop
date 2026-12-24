import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function VerifyEmailPage() {
  return (
    <main className="mx-auto flex max-w-[480px] flex-col justify-center px-4 py-16">
      <div className="rounded-[6px] bg-white p-8 text-center shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#edf8ef] text-[#27703a]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-[#313133]">
          Email Confirmed!
        </h1>
        <p className="mt-2 text-sm text-[#66666b]">
          Your SokoHub email address has been verified. You&apos;re all set to
          shop, track orders, and receive instant email receipts.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-[4px] bg-[#f68b1e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07b15]"
          >
            Go to My Dashboard
          </Link>
          <Link
            href="/shop"
            className="rounded-[4px] border border-[#dedee1] bg-white px-5 py-2.5 text-xs font-bold text-[#313133] transition hover:border-[#f68b1e] hover:text-[#bc5d00]"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </main>
  );
}
