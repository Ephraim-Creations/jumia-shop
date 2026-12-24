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
    <article className="group flex flex-col overflow-hidden rounded-[4px] border border-[#ececee] bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_7px_18px_rgba(36,36,39,0.1)]">
      <Link
        href={`/product/${product.id}`}
        className="relative block h-[155px] overflow-hidden bg-[#f7f7f7] sm:h-[180px]"
      >
        <SafeImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />
        <span className="absolute top-2.5 left-2.5 rounded-[2px] bg-[#fff0df] px-1.5 py-0.5 text-[10px] font-bold text-[#bc5d00]">
          {product.discountBadge}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-2 min-h-[36px] text-xs leading-[1.45] font-medium text-[#313133] transition hover:text-[#f68b1e] sm:min-h-[40px] sm:text-[13px]"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 font-display text-[14px] font-bold text-[#313133] sm:text-[15px]">
          {formatPrice(product.price)}
        </div>
        <div className="text-[11px] text-[#99999d] line-through">
          {formatPrice(product.oldPrice)}
        </div>

        <div
          className="mt-1.5 flex items-center gap-1 text-[11px] text-[#da851b]"
          aria-label={`Rated ${product.rating} out of 5`}
        >
          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
          <span className="font-semibold">{product.rating.toFixed(1)}</span>
          <span className="text-[#75757a]">({getReviewCount(product.rating)})</span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-auto flex h-8 w-full items-center justify-center gap-1.5 rounded-[3px] border text-[10px] font-bold tracking-[0.5px] uppercase transition sm:mt-3 sm:h-[34px] ${
            justAdded
              ? 'border-[#cce9d0] bg-[#edf8ef] text-[#27703a]'
              : 'border-[#f1a24d] bg-white text-[#c26911] group-hover:border-[#f68b1e] group-hover:bg-[#f68b1e] group-hover:text-white'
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
