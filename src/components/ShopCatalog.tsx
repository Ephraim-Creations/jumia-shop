'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, Category, PRODUCTS, Product } from '@/data/products';
import { ProductCard } from './ProductCard';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export function ShopCatalog({ products = PRODUCTS }: { products?: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const initialQueryParam = searchParams.get('q') ?? '';

  const validInitialCategory: Category = CATEGORIES.includes(
    initialCategoryParam as Category
  )
    ? (initialCategoryParam as Category)
    : 'All products';

  const [activeCategory, setActiveCategory] =
    useState<Category>(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQueryParam);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Keep state synced when navigating via navbar search or category links
  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q') ?? '';
    setActiveCategory(
      CATEGORIES.includes(paramCat as Category)
        ? (paramCat as Category)
        : 'All products'
    );
    setSearchQuery(paramQ);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All products' || product.category === activeCategory;
      const matchesQuery =
        !q ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesQuery;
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
    return matches;
  }, [products, activeCategory, searchQuery, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'All products' ||
    searchQuery.trim() !== '' ||
    sortBy !== 'featured';

  const clearFilters = () => {
    setActiveCategory('All products');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="space-y-5">
      {/* Header + Controls */}
      <div className="rounded-[4px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[1px] text-[#99999d] uppercase">
              Full catalog
            </p>
            <h1 className="mt-0.5 font-display text-2xl font-extrabold text-[#313133]">
              Shop SokoHub
            </h1>
            <p className="mt-1 text-xs text-[#75757a] sm:text-sm">
              Browse all {products.length} everyday deals with transparent KSh
              pricing.
            </p>
          </div>

          {/* Search & Sort controls */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8b8b90]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by name or keyword..."
                aria-label="Filter catalog products"
                className="h-10 w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] pr-8 pl-9 text-xs text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#8b8b90] hover:text-[#313133]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-[#75757a]">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="shrink-0">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-[4px] border border-[#dedee1] bg-white px-3 text-xs font-semibold text-[#313133] outline-none transition focus:border-[#f68b1e] sm:text-sm"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          </div>
        </div>

        {/* Category filter pills */}
        <div
          role="group"
          aria-label="Filter by category"
          className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pt-1 pb-1"
        >
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-[#f68b1e] bg-[#fff4e8] text-[#bc5d00]'
                    : 'border-[#e5e5e7] bg-white text-[#515156] hover:border-[#f68b1e]/50 hover:text-[#313133]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results section */}
      <section className="rounded-[4px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#75757a]">
          <p aria-live="polite">
            Showing{' '}
            <strong className="font-semibold text-[#313133]">
              {filteredProducts.length}
            </strong>{' '}
            {filteredProducts.length === 1 ? 'item' : 'items'}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
            {activeCategory !== 'All products' ? ` in ${activeCategory}` : ''}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="font-bold text-[#bc5d00] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-[#f5f5f6] text-[#a0a0a6]">
              <Search className="h-6 w-6" />
            </div>
            <h2 className="mt-3 font-display text-lg font-bold text-[#313133]">
              No products found
            </h2>
            <p className="mt-1 max-w-sm text-xs text-[#75757a] sm:text-sm">
              We couldn&apos;t find any items matching your current search or
              category selection.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-[4px] bg-[#f68b1e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07b15]"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
