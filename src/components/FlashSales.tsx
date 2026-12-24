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
      className="mt-5 overflow-hidden rounded-[4px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
    >
      {/* Orange header bar */}
      <div className="flex h-[52px] items-center justify-between bg-[#f68b1e] px-3.5 text-white sm:px-5">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 fill-current" aria-hidden="true" />
          <h2
            id="flash-sales-heading"
            className="font-display text-sm font-bold sm:text-base"
          >
            Flash sales
          </h2>
        </div>

        <div className="flex items-center gap-2 text-[11px] sm:text-xs">
          <span className="hidden xs:inline sm:inline">Ends in</span>
          <span
            aria-live="off"
            className="rounded-[3px] bg-white px-2 py-1 font-bold text-[#5e350f] tabular-nums"
          >
            {formatTime(secondsLeft)}
          </span>
        </div>

        <Link
          href="/shop"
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
              className="group w-[164px] shrink-0 snap-start overflow-hidden rounded-[4px] border border-[#efeff0] bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(32,32,36,0.1)] sm:w-[184px]"
            >
              <div className="relative h-[120px] w-full overflow-hidden bg-[#f5f5f5] sm:h-[132px]">
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="184px"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 rounded-[2px] bg-[#fff0df] px-1.5 py-0.5 text-[10px] font-bold text-[#bc5d00]">
                  {product.discountBadge}
                </span>
              </div>

              <div className="p-2.5">
                <p className="truncate text-xs font-medium text-[#313133] group-hover:text-[#f68b1e]">
                  {product.name}
                </p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display text-xs font-bold text-[#313133] sm:text-[13px]">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-[10px] text-[#929297] line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] text-[#777777]">
                  <span>Limited stock</span>
                  <span>{remaining}% left</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-[#eeeeee]">
                  <div
                    className="h-full bg-[#f68b1e]"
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
