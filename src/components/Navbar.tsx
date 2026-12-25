'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Search, Shield, ShoppingBag, User, X } from 'lucide-react';
import { useSession } from '@/lib/auth-client';
import { BrandLogo } from './BrandLogo';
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
  const { data: session } = useSession();
  const [query, setQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = (session?.user as { role?: string } | undefined)?.role === 'admin';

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
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center gap-3 px-4 sm:h-[76px] sm:gap-5 sm:px-6">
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
        <Link href="/" aria-label="SokoHub home" className="shrink-0">
          <BrandLogo compactMobile />
        </Link>

        {/* Search form */}
        <form
          onSubmit={handleSearch}
          role="search"
          className="flex h-10 flex-1 items-center overflow-hidden rounded-[6px] border border-[#cbd5e1] bg-[#f8fafc] transition focus-within:border-[#2638b8] focus-within:bg-white sm:h-11 sm:max-w-[460px]"
        >
          <label htmlFor="navbar-search" className="sr-only">
            Search products
          </label>
          <Search
            className="ml-3 h-4 w-4 shrink-0 text-[#64748b]"
            aria-hidden="true"
          />
          <input
            id="navbar-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search TVs, fridges, bicycles, utensils, phones..."
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-[13px] text-[#0f172a] outline-none placeholder:text-[#94a3b8] sm:text-sm"
          />
          <button
            type="submit"
            className="h-full shrink-0 bg-[#2638b8] px-3.5 text-xs font-bold text-white transition hover:bg-[#1d2c96] sm:px-5 sm:text-sm"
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
                    ? 'bg-[#eef2ff] text-[#2638b8]'
                    : 'text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions: Auth + Cart */}
        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-auto">
          {session ? (
            <>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="hidden items-center gap-1.5 rounded-md bg-[#0f172a] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#1e293b] sm:inline-flex"
                >
                  <Shield className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
                  Admin
                </Link>
              )}
              <Link
                href="/dashboard"
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-bold transition sm:px-3 sm:text-sm ${
                  pathname.startsWith('/dashboard')
                    ? 'bg-[#eef2ff] text-[#2638b8]'
                    : 'text-[#0f172a] hover:bg-[#f1f5f9]'
                }`}
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span className="hidden max-w-[100px] truncate sm:inline">
                  {session.user.name.split(' ')[0]}
                </span>
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="hidden items-center gap-1.5 rounded-md border border-[#cbd5e1] px-3 py-2 text-xs font-bold text-[#0f172a] transition hover:border-[#2638b8] hover:text-[#2638b8] sm:inline-flex sm:text-sm"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Sign In
            </Link>
          )}

          {/* Cart trigger */}
          <button
            type="button"
            onClick={openCart}
            className="inline-flex shrink-0 items-center gap-2 rounded-md px-2 py-1.5 font-bold text-[#0f172a] transition hover:bg-[#f1f5f9]"
            aria-label={`Open shopping cart with ${itemCount} items`}
          >
            <ShoppingBag className="h-5 w-5 text-[#0f172a]" aria-hidden="true" />
            <span className="hidden text-sm sm:inline">Cart</span>
            <span
              aria-live="polite"
              className="grid h-5 min-w-[20px] place-items-center rounded-full bg-[#00a896] px-1.5 text-[11px] font-bold text-white"
            >
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          </button>
        </div>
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
            <div className="mt-2 border-t border-[#eeeeee] pt-2">
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-md px-3 py-2.5 text-sm font-bold text-[#313133] hover:bg-[#f5f5f6]"
                  >
                    My Dashboard ({session.user.name})
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-sm font-bold text-[#bc5d00] hover:bg-[#fff4e8]"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                </>
              ) : (
                <div className="flex gap-2 px-1 pt-1">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 rounded-[4px] border border-[#dedee1] py-2 text-center text-xs font-bold text-[#313133]"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 rounded-[4px] bg-[#f68b1e] py-2 text-center text-xs font-bold text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
