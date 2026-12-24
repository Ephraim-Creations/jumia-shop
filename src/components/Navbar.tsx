'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from './CartProvider';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();
  const [query, setQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileMenuOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.07] bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center gap-3 px-4 sm:h-[76px] sm:gap-6 sm:px-6">
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#313133] hover:bg-[#f1f1f2] lg:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Brand */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2 font-display text-[19px] font-extrabold tracking-tight text-[#313133] sm:text-[21px]"
          aria-label="SokoHub home"
        >
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-[#f68b1e] text-[18px] font-extrabold text-white sm:h-[34px] sm:w-[34px] sm:text-[20px]">
            S
          </span>
          <span className="hidden xs:inline sm:inline">
            Soko<span className="text-[#f68b1e]">Hub</span>
          </span>
        </Link>

        {/* Search form */}
        <form
          onSubmit={handleSearch}
          role="search"
          className="flex h-10 flex-1 items-center overflow-hidden rounded-[5px] border border-[#dedee1] bg-[#fafafa] transition focus-within:border-[#f68b1e] focus-within:bg-white sm:h-11 sm:max-w-[540px]"
        >
          <label htmlFor="navbar-search" className="sr-only">
            Search products
          </label>
          <Search
            className="ml-3 h-4 w-4 shrink-0 text-[#7a7a7d]"
            aria-hidden="true"
          />
          <input
            id="navbar-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands and categories"
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-[13px] text-[#313133] outline-none placeholder:text-[#8b8b90] sm:text-sm"
          />
          <button
            type="submit"
            className="h-full shrink-0 bg-[#f68b1e] px-3.5 text-xs font-bold text-white transition hover:bg-[#e07b15] sm:px-5 sm:text-sm"
          >
            Search
          </button>
        </form>

        {/* Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-[#fff4e8] text-[#bc5d00]'
                    : 'text-[#4c4c50] hover:bg-[#f5f5f6] hover:text-[#313133]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Cart trigger */}
        <button
          type="button"
          onClick={openCart}
          className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-md px-2 py-1.5 font-bold text-[#313133] transition hover:bg-[#f5f5f6] lg:ml-0"
          aria-label={`Open shopping cart with ${itemCount} items`}
        >
          <ShoppingBag className="h-5 w-5 text-[#313133]" aria-hidden="true" />
          <span className="hidden text-sm sm:inline">Cart</span>
          <span
            aria-live="polite"
            className="grid h-5 min-w-[20px] place-items-center rounded-full bg-[#f68b1e] px-1.5 text-[11px] font-bold text-white"
          >
            {itemCount > 99 ? '99+' : itemCount}
          </span>
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#ececee] bg-white px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#fff4e8] text-[#bc5d00]'
                      : 'text-[#4c4c50] hover:bg-[#f5f5f6]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
