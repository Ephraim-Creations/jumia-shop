'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, Search, SlidersHorizontal, X, Zap } from 'lucide-react';
import { CATEGORIES, Category, PRODUCTS, Product, formatPrice } from '@/data/products';
import { ProductCard } from './ProductCard';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'discount';

const PRICE_PRESETS = [
  { label: 'Any price', min: '', max: '' },
  { label: 'Under KSh 2,500', min: '', max: '2500' },
  { label: 'KSh 2,500 – 10,000', min: '2500', max: '10000' },
  { label: 'KSh 10,000 – 30,000', min: '10000', max: '30000' },
  { label: 'Above KSh 30,000', min: '30000', max: '' },
];

export function ShopCatalog({ products = PRODUCTS }: { products?: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const initialQueryParam = searchParams.get('q') ?? '';
  const initialFlashParam = searchParams.get('flash') === '1';

  const validInitialCategory: Category = CATEGORIES.includes(
    initialCategoryParam as Category
  )
    ? (initialCategoryParam as Category)
    : 'All products';

  const [activeCategory, setActiveCategory] =
    useState<Category>(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQueryParam);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [flashOnly, setFlashOnly] = useState(initialFlashParam);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q') ?? '';
    const paramFlash = searchParams.get('flash') === '1';
    setActiveCategory(
      CATEGORIES.includes(paramCat as Category)
        ? (paramCat as Category)
        : 'All products'
    );
    setSearchQuery(paramQ);
    setFlashOnly(paramFlash);
  }, [searchParams]);

  // Count per category for sidebar badges
  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    map.set('All products', products.length);
    for (const p of products) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;

    const matches = products.filter((product) => {
      if (
        activeCategory !== 'All products' &&
        product.category !== activeCategory
      ) {
        return false;
      }
      if (
        q &&
        !`${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (min !== null && Number.isFinite(min) && product.price < min) {
        return false;
      }
      if (max !== null && Number.isFinite(max) && product.price > max) {
        return false;
      }
      if (flashOnly && !product.isFlashSale) {
        return false;
      }
      if (inStockOnly && (product.stock ?? 1) <= 0) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-low') {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-high') {
      return [...matches].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...matches].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'discount') {
      return [...matches].sort((a, b) => {
        const discA = a.oldPrice > a.price ? (a.oldPrice - a.price) / a.oldPrice : 0;
        const discB = b.oldPrice > b.price ? (b.oldPrice - b.price) / b.oldPrice : 0;
        return discB - discA;
      });
    }
    return matches;
  }, [
    products,
    activeCategory,
    searchQuery,
    minPrice,
    maxPrice,
    flashOnly,
    inStockOnly,
    sortBy,
  ]);

  const hasActiveFilters =
    activeCategory !== 'All products' ||
    searchQuery.trim() !== '' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    flashOnly ||
    inStockOnly ||
    sortBy !== 'featured';

  const clearFilters = () => {
    setActiveCategory('All products');
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setFlashOnly(false);
    setInStockOnly(false);
    setSortBy('featured');
  };

  const sidebarContent = (
    <div className="space-y-5">
      {/* Categories */}
      <div>
        <h2 className="mb-2.5 font-display text-xs font-extrabold tracking-wider text-[#64748b] uppercase">
          Categories
        </h2>
        <div className="space-y-0.5">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            const count = categoryCounts.get(category) ?? 0;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setMobileFiltersOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-[5px] px-2.5 py-2 text-left text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#eef2ff] text-[#2638b8]'
                    : 'text-[#334155] hover:bg-[#f8fafc]'
                }`}
              >
                <span className="truncate">{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? 'bg-[#2638b8] text-white'
                      : 'bg-[#f1f5f9] text-[#64748b]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-[#e2e8f0] pt-4">
        <h2 className="mb-2.5 font-display text-xs font-extrabold tracking-wider text-[#64748b] uppercase">
          Price Range (KSh)
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-[4px] border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1.5 text-xs outline-none focus:border-[#2638b8] focus:bg-white"
          />
          <input
            type="number"
            min={0}
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-[4px] border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1.5 text-xs outline-none focus:border-[#2638b8] focus:bg-white"
          />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const active = minPrice === preset.min && maxPrice === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setMinPrice(preset.min);
                  setMaxPrice(preset.max);
                }}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'border-[#2638b8] bg-[#eef2ff] text-[#2638b8]'
                    : 'border-[#e2e8f0] bg-white text-[#475569] hover:border-[#2638b8]/40'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Toggles */}
      <div className="space-y-2.5 border-t border-[#e2e8f0] pt-4">
        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#334155]">
          <input
            type="checkbox"
            checked={flashOnly}
            onChange={(e) => setFlashOnly(e.target.checked)}
            className="h-4 w-4 accent-[#2638b8]"
          />
          <Zap className="h-3.5 w-3.5 text-[#00a896]" />
          Flash Deals only
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#334155]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 accent-[#2638b8]"
          />
          In stock only
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full rounded-[5px] border border-[#cbd5e1] py-2 text-xs font-bold text-[#2638b8] transition hover:bg-[#eef2ff]"
        >
          Reset all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Desktop Filter Sidebar */}
      <aside className="hidden h-fit rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] lg:sticky lg:top-[92px] lg:block">
        {sidebarContent}
      </aside>

      {/* Right Main Area */}
      <div className="space-y-4">
        {/* Top Search & Sort Bar */}
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[1.2px] text-[#008a7b] uppercase">
                SokoHub Catalog
              </p>
              <h1 className="mt-0.5 font-display text-2xl font-extrabold text-[#0f172a]">
                {activeCategory === 'All products'
                  ? 'All Products'
                  : activeCategory}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Mobile filter toggle */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="inline-flex h-10 items-center gap-1.5 rounded-[5px] border border-[#cbd5e1] bg-white px-3 text-xs font-bold text-[#0f172a] lg:hidden"
              >
                <Filter className="h-3.5 w-3.5 text-[#2638b8]" />
                Filters
              </button>

              <div className="relative flex-1 sm:w-60">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748b]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search catalog..."
                  aria-label="Search catalog products"
                  className="h-10 w-full rounded-[5px] border border-[#cbd5e1] bg-[#f8fafc] pr-8 pl-9 text-xs text-[#0f172a] outline-none transition focus:border-[#2638b8] focus:bg-white sm:text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-[#64748b]">
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 rounded-[5px] border border-[#cbd5e1] bg-white px-3 text-xs font-semibold text-[#0f172a] outline-none focus:border-[#2638b8]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </label>
            </div>
          </div>

          {/* Mobile collapsible filters */}
          {mobileFiltersOpen && (
            <div className="mt-4 border-t border-[#e2e8f0] pt-4 lg:hidden">
              {sidebarContent}
            </div>
          )}

          {/* Active status & filter chips */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748b]">
            <p aria-live="polite">
              Showing{' '}
              <strong className="font-bold text-[#0f172a]">
                {filteredProducts.length}
              </strong>{' '}
              of {products.length} items
              {minPrice ? ` · Min ${formatPrice(Number(minPrice))}` : ''}
              {maxPrice ? ` · Max ${formatPrice(Number(maxPrice))}` : ''}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-bold text-[#2638b8] hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <section className="rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-5">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-[#eef2ff] text-[#2638b8]">
                <Search className="h-6 w-6" />
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-[#0f172a]">
                No matching products
              </h2>
              <p className="mt-1 max-w-sm text-xs text-[#64748b] sm:text-sm">
                Try widening your KSh price range, clearing search keywords, or
                browsing another category.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-[5px] bg-[#2638b8] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1d2c96]"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
