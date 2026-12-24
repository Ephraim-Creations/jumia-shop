import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  ShieldCheck,
  Star,
  Truck,
  Undo2,
} from 'lucide-react';
import {
  PRODUCTS,
  formatPrice,
  getProductById,
  getRelatedProducts,
  getReviewCount,
} from '@/data/products';
import { SafeImage } from '@/components/SafeImage';
import { ProductDetailActions } from '@/components/ProductDetailActions';
import { ProductCard } from '@/components/ProductCard';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) {
    return { title: 'Product Not Found' };
  }
  return {
    title: product.name,
    description: `${product.description} Available for ${formatPrice(product.price)} at SokoHub.`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    notFound();
  }

  const savings = Math.max(0, product.oldPrice - product.price);
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <main className="mx-auto max-w-[1320px] px-4 py-5 pb-16 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#75757a]"
      >
        <Link href="/" className="hover:text-[#f68b1e]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/shop" className="hover:text-[#f68b1e]">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          href={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#f68b1e]"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-[#313133]">{product.name}</span>
      </nav>

      {/* Main product card */}
      <section className="grid grid-cols-1 overflow-hidden rounded-[6px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)] md:grid-cols-2">
        {/* Large image */}
        <div className="relative min-h-[300px] bg-[#f7f7f7] sm:min-h-[420px] md:min-h-[480px]">
          <SafeImage
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="absolute top-4 left-4 rounded-[3px] bg-[#fff0df] px-2.5 py-1 text-xs font-bold text-[#bc5d00]">
            {product.discountBadge}
          </span>
        </div>

        {/* Details */}
        <div className="flex flex-col p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="rounded-full bg-[#fff4e8] px-3 py-1 text-[11px] font-bold tracking-wide text-[#bc5d00] uppercase transition hover:bg-[#ffe8cf]"
            >
              {product.category}
            </Link>
            <span className="text-xs font-medium text-[#27703a]">
              In Stock · Ready for Dispatch
            </span>
          </div>

          <h1 className="mt-3 font-display text-2xl font-extrabold text-[#313133] sm:text-3xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-2.5 flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1 font-bold text-[#da851b]">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-xs text-[#75757a]">
              ({getReviewCount(product.rating)} verified ratings)
            </span>
          </div>

          {/* Price block */}
          <div className="mt-5 rounded-[4px] border border-[#f0f0f2] bg-[#fafafa] p-4">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-2xl font-extrabold text-[#313133] sm:text-3xl">
                {formatPrice(product.price)}
              </span>
              <span className="text-sm text-[#99999d] line-through">
                {formatPrice(product.oldPrice)}
              </span>
              <span className="rounded-[3px] bg-[#fff0df] px-2 py-0.5 text-xs font-bold text-[#bc5d00]">
                {product.discountBadge}
              </span>
            </div>
            {savings > 0 && (
              <p className="mt-1 text-xs font-medium text-[#27703a]">
                You save {formatPrice(savings)}
              </p>
            )}
          </div>

          {/* Description */}
          <p className="mt-5 text-sm leading-relaxed text-[#55555a]">
            {product.description}
          </p>

          {/* Interactive actions */}
          <ProductDetailActions product={product} />

          {/* Delivery & Trust highlights */}
          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[#ececee] pt-5 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#f68b1e]" />
              <div>
                <p className="text-xs font-bold text-[#313133]">
                  Kenya-wide Delivery
                </p>
                <p className="text-[11px] text-[#75757a]">
                  Same-day in Nairobi & fast upcountry parcel
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#f68b1e]" />
              <div>
                <p className="text-xs font-bold text-[#313133]">
                  Quality Checked
                </p>
                <p className="text-[11px] text-[#75757a]">
                  Inspected before dispatch
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Undo2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f68b1e]" />
              <div>
                <p className="text-xs font-bold text-[#313133]">
                  Easy 7-Day Returns
                </p>
                <p className="text-[11px] text-[#75757a]">
                  Hassle-free support via WhatsApp
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section aria-labelledby="related-heading" className="mt-7">
        <div className="mb-3.5 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[1px] text-[#99999d] uppercase">
              More in {product.category}
            </p>
            <h2
              id="related-heading"
              className="mt-0.5 font-display text-lg font-bold text-[#313133] sm:text-xl"
            >
              Related products
            </h2>
          </div>
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="text-xs font-bold text-[#bc5d00] hover:underline sm:text-sm"
          >
            See all in {product.category}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
