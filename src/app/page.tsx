import Link from 'next/link';
import {
  ArrowRight,
  Bike,
  Cpu,
  Home as HomeIcon,
  LayoutGrid,
  Refrigerator,
  Shirt,
  Smartphone,
  Sparkles,
  Tv,
  UtensilsCrossed,
} from 'lucide-react';
import { CATEGORIES, Category } from '@/data/products';
import { getAllProducts } from '@/lib/products-service';
import { HeroCarousel } from '@/components/HeroCarousel';
import { FlashSales } from '@/components/FlashSales';
import { ProductCard } from '@/components/ProductCard';

export const dynamic = 'force-dynamic';

const CATEGORY_ICON_MAP: Record<
  Category,
  React.ComponentType<{ className?: string }>
> = {
  'All products': LayoutGrid,
  'TVs & Audio': Tv,
  'Appliances & Fridges': Refrigerator,
  'Phones & Tablets': Smartphone,
  'Electronics & Computing': Cpu,
  'Sports & Wheels': Bike,
  'Kitchen & Utensils': UtensilsCrossed,
  'Home & Living': HomeIcon,
  'Clothing & Fashion': Shirt,
  'Health & Beauty': Sparkles,
};

function categoryHref(category: Category): string {
  if (category === 'All products') return '/shop';
  return `/shop?category=${encodeURIComponent(category)}`;
}

export default async function HomePage() {
  const allProducts = await getAllProducts();
  const popularProducts = allProducts.slice(0, 10);
  const sportsAndKitchen = allProducts
    .filter(
      (p) =>
        p.category === 'Sports & Wheels' || p.category === 'Kitchen & Utensils'
    )
    .slice(0, 5);

  return (
    <main className="mx-auto max-w-[1320px] px-4 pt-4 pb-16 sm:px-6 sm:pt-5">
      {/* Hero section with desktop category sidebar + carousel */}
      <section
        aria-label="Featured offers"
        className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)]"
      >
        {/* Desktop category sidebar */}
        <nav
          aria-label="Shop by category"
          className="hidden rounded-[8px] border border-[#e2e8f0] bg-white p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:block"
        >
          <h2 className="mb-2.5 px-2 font-display text-xs font-extrabold tracking-wider text-[#64748b] uppercase">
            Departments
          </h2>
          <div className="flex flex-col gap-0.5">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICON_MAP[category];
              return (
                <Link
                  key={category}
                  href={categoryHref(category)}
                  className="flex items-center gap-2.5 rounded-[5px] px-2.5 py-2 text-[13px] font-medium text-[#334155] transition hover:bg-[#eef2ff] hover:text-[#2638b8]"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#64748b]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{category}</span>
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
            className="shrink-0 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] transition hover:border-[#2638b8] hover:bg-[#eef2ff] hover:text-[#2638b8]"
          >
            {category}
          </Link>
        ))}
      </nav>

      {/* Flash Deals section */}
      <FlashSales products={allProducts} />

      {/* Featured / Popular products grid */}
      <section
        aria-labelledby="popular-heading"
        className="mt-5 rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-5"
      >
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[1.2px] text-[#008a7b] uppercase">
              Top Kenyan Picks
            </p>
            <h2
              id="popular-heading"
              className="mt-0.5 font-display text-lg font-extrabold text-[#0f172a] sm:text-xl"
            >
              TVs, Fridges, Phones &amp; Tech
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#2638b8] transition hover:underline sm:text-sm"
          >
            Explore all {allProducts.length} products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Sports, Wheels & Kitchen Spotlight */}
      {sportsAndKitchen.length > 0 && (
        <section
          aria-labelledby="spotlight-heading"
          className="mt-5 rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-5"
        >
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[1.2px] text-[#2638b8] uppercase">
                Active &amp; Everyday Living
              </p>
              <h2
                id="spotlight-heading"
                className="mt-0.5 font-display text-lg font-extrabold text-[#0f172a] sm:text-xl"
              >
                Bicycles, Inline Skates &amp; Kitchen Essentials
              </h2>
            </div>

            <Link
              href="/shop?category=Sports+%26+Wheels"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#008a7b] transition hover:underline sm:text-sm"
            >
              See Sports &amp; Wheels
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5">
            {sportsAndKitchen.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
