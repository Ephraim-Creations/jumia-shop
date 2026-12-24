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
    <div className="relative grid min-h-[260px] grid-cols-[1fr_0.65fr] items-center overflow-hidden rounded-[4px] bg-[#fae3c9] sm:min-h-[320px] sm:grid-cols-[1fr_0.85fr] lg:grid-cols-[1fr_0.92fr]">
      {/* Copy */}
      <div className="relative z-10 py-6 pr-3 pl-5 sm:py-8 sm:pl-9 lg:pl-12">
        <p className="mb-2.5 text-[10px] font-bold tracking-[1px] text-[#9a571b] uppercase">
          {slide.eyebrow}
        </p>
        <h1 className="font-display text-[28px] leading-[1.08] font-extrabold text-[#282522] sm:text-[36px] lg:text-[42px]">
          {slide.titleLines[0]}
          <br />
          {slide.titleLines[1]}
        </h1>
        <p className="mt-3 mb-5 max-w-[320px] text-xs text-[#5d5145] sm:text-sm">
          {slide.description}
        </p>
        <Link
          href={slide.ctaHref}
          className="inline-flex items-center gap-2.5 rounded-[3px] bg-[#282522] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07b15]"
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
                className={`h-1 rounded-full transition-all ${
                  isCurrent
                    ? 'w-8 bg-[#282522]'
                    : 'w-5 bg-[#c9a989] hover:bg-[#a98664]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Diagonal clipped image */}
      <div
        className="relative h-full min-h-[260px] w-full overflow-hidden sm:min-h-[320px]"
        style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)' }}
      >
        <SafeImage
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority
          sizes="(max-width: 768px) 45vw, 480px"
          className="object-cover transition-opacity duration-500"
        />
      </div>

      {/* Slide counter */}
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-3 z-10 text-[11px] font-bold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]"
      >
        0{activeIndex + 1} / 0{PROMOTIONS.length}
      </span>
    </div>
  );
}
