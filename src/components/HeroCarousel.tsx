'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROMOTIONS } from '@/data/products';
import { SafeImage } from './SafeImage';

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROMOTIONS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = PROMOTIONS[activeIndex];

  return (
    <div className="relative grid min-h-[270px] grid-cols-[1fr_0.65fr] items-center overflow-hidden rounded-[8px] bg-gradient-to-br from-[#1b278c] via-[#2638b8] to-[#0f766e] text-white sm:min-h-[340px] sm:grid-cols-[1fr_0.85fr] lg:grid-cols-[1fr_0.95fr]">
      {/* Copy */}
      <div className="relative z-10 py-7 pr-3 pl-5 sm:py-9 sm:pl-9 lg:pl-12">
        <p className="mb-2.5 text-[10px] font-bold tracking-[1.2px] text-[#5eead4] uppercase">
          {slide.eyebrow}
        </p>
        <h1 className="font-display text-[28px] leading-[1.08] font-extrabold text-white sm:text-[36px] lg:text-[42px]">
          {slide.titleLines[0]}
          <br />
          {slide.titleLines[1]}
        </h1>
        <p className="mt-3 mb-5 max-w-[340px] text-xs text-white/85 sm:text-sm">
          {slide.description}
        </p>
        <Link
          href={slide.ctaHref}
          className="inline-flex items-center gap-2.5 rounded-[5px] bg-[#00a896] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#008f80]"
        >
          {slide.ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        {/* Slide indicators */}
        <div
          className="mt-6 flex items-center gap-1.5 sm:mt-7"
          aria-label="Choose promotion"
        >
          {PROMOTIONS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.eyebrow}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show promotion ${idx + 1}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all ${
                  isCurrent
                    ? 'w-8 bg-[#5eead4]'
                    : 'w-4 bg-white/35 hover:bg-white/60'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Diagonal clipped image */}
      <div
        className="relative h-full min-h-[270px] w-full overflow-hidden sm:min-h-[340px]"
        style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0 100%)' }}
      >
        <SafeImage
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority
          sizes="(max-width: 768px) 45vw, 500px"
          className="object-cover transition-opacity duration-500"
        />
      </div>

      {/* Slide counter */}
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-3 z-10 rounded bg-black/40 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs"
      >
        0{activeIndex + 1} / 0{PROMOTIONS.length}
      </span>
    </div>
  );
}
