'use client';

import React, { useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import { useCart } from './CartProvider';

interface ProductDetailActionsProps {
  product: Product;
}

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const { addToCart, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyWhatsApp = () => {
    const url = buildWhatsAppOrderUrl([{ product, quantity }]);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mt-6 space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        {/* Quantity selector */}
        <div
          aria-label="Quantity"
          className="flex h-11 w-full items-center justify-between rounded-[4px] border border-[#dedee1] bg-white sm:w-32"
        >
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="grid h-full w-10 place-items-center text-[#313133] transition hover:bg-[#f5f5f6]"
          >
            <Minus className="h-4 w-4" />
          </button>
          <output className="text-sm font-bold text-[#313133]">
            {quantity}
          </output>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
            className="grid h-full w-10 place-items-center text-[#313133] transition hover:bg-[#f5f5f6]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Add to Cart button */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#f68b1e] px-6 text-sm font-bold text-white transition hover:bg-[#e07b15] active:scale-[0.99]"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </>
          )}
        </button>
      </div>

      {/* Buy Now on WhatsApp button */}
      <button
        type="button"
        onClick={handleBuyWhatsApp}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[#25d366] px-6 text-sm font-bold text-[#14341e] transition hover:brightness-95 active:scale-[0.99]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Buy Now on WhatsApp
      </button>
    </div>
  );
}
