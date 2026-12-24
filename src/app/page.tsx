import Link from 'next/link';
import {
  ArrowRight,
  Cpu,
  Home as HomeIcon,
  LayoutGrid,
  Shirt,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, Category } from '@/data/products';
import { getAllProducts } from '@/lib/products-service';
import { HeroCarousel } from '@/components/HeroCarousel';
import { FlashSales } from '@/components/FlashSales';
import { ProductCard } from '@/components/ProductCard';

export const dynamic = 'force-dynamic';

const CATEGORY_ICON_MAP: Record<Category, React.ComponentType<{ className?: string }>> = {
  'All products': LayoutGrid,
  Electronics: Cpu,
  Fashion: Shirt,
  'Home & Living': HomeIcon,
  'Phones & Tablets': Smartphone,
  'Health & Beauty': Sparkles,
};

function categoryHref(category: Category): string {
  if (category === 'All products') return '/shop';
  return `/shop?category=${encodeURIComponent(category)}`;
}

export default async function HomePage() {
  const allProducts = await getAllProducts();
  const popularProducts = allProducts.slice(0, 10);

  return (
    <main className="mx-auto max-w-[1320px] px-4 pt-4 pb-16 sm:px-6 sm:pt-5">
      {/* Hero section with desktop category sidebar + carousel */}
      <section
        aria-label="Featured offers"
        className="grid grid-cols-1 gap-4 lg:grid-cols-[220px_minmax(0,1fr)]"
      >
        {/* Desktop category sidebar */}
        <nav
          aria-label="Shop by category"
          className="hidden rounded-[4px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] lg:block"
        >
          <h2 className="mb-3 font-display text-sm font-bold text-[#313133]">
            Shop categories
          </h2>
          <div className="flex flex-col gap-0.5">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICON_MAP[category];
              return (
                <Link
                  key={category}
                  href={categoryHref(category)}
                  className="flex items-center gap-2.5 rounded-[3px] px-2.5 py-2 text-[13px] font-medium text-[#515156] transition hover:bg-[#fff4e8] hover:text-[#bc5d00]"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#75757a]" aria-hidden="true" />
                  <span>{category}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Hero promotional carousel */}
        <HeroCarousel />
      </section>

      {/* Mobile horizontal category pills */}
      <nav
        aria-label="Shop categories"
        className="no-scrollbar mt-3.5 -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden"
      >
        {CATEGORIES.map((category) => (
          <Link
            key={category}
            href={categoryHref(category)}
            className="shrink-0 rounded-full border border-[#e5e5e7] bg-white px-3.5 py-2 text-xs font-medium text-[#515156] transition hover:border-[#f68b1e] hover:bg-[#fff4e8] hover:text-[#bc5d00]"
          >
            {category}
          </Link>
        ))}
      </nav>

      {/* Flash Sales section */}
      <FlashSales products={allProducts} />

      {/* Featured / Popular products grid */}
      <section
        aria-labelledby="popular-heading"
        className="mt-5 rounded-[4px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] sm:p-5"
      >
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[1px] text-[#99999d] uppercase">
              Thoughtfully picked
            </p>
            <h2
              id="popular-heading"
              className="mt-0.5 font-display text-lg font-bold text-[#313133] sm:text-xl"
            >
              Popular right now
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#bc5d00] transition hover:text-[#f68b1e] sm:text-sm"
          >
            View all {allProducts.length} items
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
