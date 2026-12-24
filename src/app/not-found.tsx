import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[1320px] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-bold tracking-widest text-[#f68b1e] uppercase">
        404 · Page not found
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#313133]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#75757a]">
        The product or page you&apos;re looking for may have moved. Head back to
        our catalog to explore everyday deals.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-[4px] bg-[#f68b1e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07b15]"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="rounded-[4px] border border-[#dedee1] bg-white px-5 py-2.5 text-xs font-bold text-[#313133] transition hover:border-[#f68b1e] hover:text-[#bc5d00]"
        >
          Browse Shop
        </Link>
      </div>
    </main>
  );
}
