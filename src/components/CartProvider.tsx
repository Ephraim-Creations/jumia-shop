'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { PRODUCTS as STATIC_PRODUCTS, Product } from '@/data/products';

const CART_STORAGE_KEY = 'sokohub-cart-v1';

export interface CartLine {
  id: number;
  quantity: number;
}

export interface HydratedCartLine {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: HydratedCartLine[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (productId: number, quantity?: number) => void;
  updateQuantity: (productId: number, delta: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function parseStoredCart(raw: string | null): CartLine[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is CartLine =>
        typeof line === 'object' &&
        line !== null &&
        typeof line.id === 'number' &&
        Number.isInteger(line.quantity) &&
        line.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [catalog, setCatalog] = useState<Product[]>(STATIC_PRODUCTS);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Sync live catalog from DB so admin-created products work in CartDrawer
  useEffect(() => {
    let active = true;
    fetch('/api/products')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.products) && data.products.length > 0) {
          setCatalog(data.products);
        }
      })
      .catch(() => {
        // Keep static catalog fallback
      });
    return () => {
      active = false;
    };
  }, []);

  // Hydrate cart from localStorage on client mount
  useEffect(() => {
    try {
      const saved = parseStoredCart(localStorage.getItem(CART_STORAGE_KEY));
      setLines(saved);
    } catch {
      // Storage may be unavailable in private browsing
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist cart to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Ignore storage errors
    }
  }, [lines, hydrated]);

  // Lock body scroll when cart drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addToCart = useCallback((productId: number, quantity = 1) => {
    if (quantity < 1) return;
    setLines((prev) => {
      const existing = prev.find((line) => line.id === productId);
      if (existing) {
        return prev.map((line) =>
          line.id === productId
            ? { ...line, quantity: Math.min(99, line.quantity + quantity) }
            : line
        );
      }
      return [...prev, { id: productId, quantity: Math.min(99, quantity) }];
    });
  }, []);

  const updateQuantity = useCallback((productId: number, delta: number) => {
    setLines((prev) =>
      prev
        .map((line) =>
          line.id === productId
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((productId: number) => {
    setLines((prev) => prev.filter((line) => line.id !== productId));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const items = useMemo<HydratedCartLine[]>(() => {
    return lines
      .map((line) => {
        const product = catalog.find((p) => p.id === line.id);
        return product ? { product, quantity: line.quantity } : null;
      })
      .filter((entry): entry is HydratedCartLine => entry !== null);
  }, [lines, catalog]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
