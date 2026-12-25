'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';
import { FLASH_DEAL_STOCK, PRODUCTS, Product, formatPrice } from '@/data/products';
import { SafeImage } from './SafeImage';

const INITIAL_SECONDS = 4 * 60 * 60 + 27 * 60 + 18;

function formatTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((val) => String(val).padStart(2, '0'))
    .join(':');
}

export function FlashSales({ products = PRODUCTS }: { products?: Product[] }) {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const flashFlagged = products.filter((p) => p.isFlashSale);
  const deals = (
    flashFlagged.length > 0
      ? flashFlagged
      : products.filter((p) => p.oldPrice > p.price)
  ).slice(0, 8);

  return (
    <section
      aria-labelledby="flash-sales-heading"
      className="mt-5 overflow-hidden rounded-[8px] border border-[#e2e8f0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
    >
      {/* Royal Indigo + Electric Teal header bar */}
      <div className="flex h-[54px] items-center justify-between bg-gradient-to-r from-[#2638b8] to-[#00a896] px-4 text-white sm:px-5">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 fill-[#5eead4] text-[#5eead4]" aria-hidden="true" />
          <h2
            id="flash-sales-heading"
            className="font-display text-sm font-bold sm:text-base"
          >
            Flash Deals
          </h2>
        </div>

        <div className="flex items-center gap-2 text-[11px] sm:text-xs">
          <span className="hidden xs:inline sm:inline text-white/90">Ends in</span>
          <span
            aria-live="off"
            className="rounded-[4px] bg-white px-2.5 py-1 font-bold text-[#1d2c96] tabular-nums"
          >
            {formatTime(secondsLeft)}
          </span>
        </div>

        <Link
          href="/shop?flash=1"
          className="inline-flex items-center gap-1 text-xs font-bold text-white transition hover:underline"
        >
          See all
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Horizontal track */}
      <div
        aria-label="Flash sale products"
        className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto p-3.5 sm:p-4"
      >
        {deals.map((product, index) => {
          const remaining = FLASH_DEAL_STOCK[index] ?? 30;
          const soldPercent = 100 - remaining;

          return (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group w-[172px] shrink-0 snap-start overflow-hidden rounded-[6px] border border-[#e2e8f0] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#2638b8]/30 hover:shadow-[0_6px_18px_rgba(38,56,184,0.1)] sm:w-[192px]"
            >
              <div className="relative h-[126px] w-full overflow-hidden bg-[#f1f5f9] sm:h-[138px]">
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="192px"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                {product.discountBadge && (
                  <span className="absolute top-2 left-2 rounded-[3px] bg-[#00a896] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {product.discountBadge}
                  </span>
                )}
              </div>

              <div className="p-2.5">
                <p className="truncate text-xs font-semibold text-[#0f172a] group-hover:text-[#2638b8]">
                  {product.name}
                </p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display text-xs font-extrabold text-[#0f172a] sm:text-[13px]">
                    {formatPrice(product.price)}
                  </span>
                  {product.oldPrice > product.price && (
                    <span className="text-[10px] text-[#94a3b8] line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] text-[#64748b]">
                  <span>Limited stock</span>
                  <span>{remaining}% left</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#e2e8f0]">
                  <div
                    className="h-full bg-[#00a896]"
                    style={{ width: `${soldPercent}%` }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
