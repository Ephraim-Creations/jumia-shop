'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Star } from 'lucide-react';
import { Product, formatPrice, getReviewCount } from '@/data/products';
import { useCart } from './CartProvider';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-[6px] border border-[#e2e8f0] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#2638b8]/30 hover:shadow-[0_8px_20px_rgba(38,56,184,0.09)]">
      <Link
        href={`/product/${product.id}`}
        className="relative block h-[155px] overflow-hidden bg-[#f1f5f9] sm:h-[180px]"
      >
        <SafeImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />
        {product.discountBadge && (
          <span className="absolute top-2.5 left-2.5 rounded-[3px] bg-[#00a896] px-1.5 py-0.5 text-[10px] font-bold text-white">
            {product.discountBadge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <span className="mb-1 text-[10px] font-semibold text-[#64748b]">
          {product.category}
        </span>
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-2 min-h-[34px] text-xs leading-[1.45] font-semibold text-[#0f172a] transition hover:text-[#2638b8] sm:min-h-[38px] sm:text-[13px]"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 font-display text-[14px] font-extrabold text-[#0f172a] sm:text-[15px]">
          {formatPrice(product.price)}
        </div>
        {product.oldPrice > product.price && (
          <div className="text-[11px] text-[#94a3b8] line-through">
            {formatPrice(product.oldPrice)}
          </div>
        )}

        <div
          className="mt-1.5 flex items-center gap-1 text-[11px] text-[#008a7b]"
          aria-label={`Rated ${product.rating} out of 5`}
        >
          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
          <span className="font-semibold">{product.rating.toFixed(1)}</span>
          <span className="text-[#64748b]">({getReviewCount(product.rating)})</span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-auto flex h-8 w-full items-center justify-center gap-1.5 rounded-[4px] border text-[10px] font-bold tracking-[0.5px] uppercase transition sm:mt-3 sm:h-[34px] ${
            justAdded
              ? 'border-[#00a896] bg-[#e6f7f5] text-[#007a6d]'
              : 'border-[#c7d2fe] bg-[#eef2ff] text-[#2638b8] group-hover:border-[#2638b8] group-hover:bg-[#2638b8] group-hover:text-white'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Added to cart
            </>
          ) : (
            'Add to cart'
          )}
        </button>
      </div>
    </article>
  );
}
