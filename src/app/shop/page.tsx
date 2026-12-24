import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getAllProducts } from '@/lib/products-service';
import { ShopCatalog } from '@/components/ShopCatalog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Shop All Products',
  description:
    'Browse all electronics, fashion, home & living, phones, and beauty products at SokoHub with transparent KSh prices.',
};

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <main className="mx-auto max-w-[1320px] px-4 py-5 pb-16 sm:px-6">
      <Suspense
        fallback={
          <div className="rounded-[4px] bg-white p-10 text-center text-sm text-[#75757a]">
            Loading catalog...
          </div>
        }
      >
        <ShopCatalog products={products} />
      </Suspense>
    </main>
  );
}
