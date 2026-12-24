export type Category =
  | 'All products'
  | 'Electronics'
  | 'Fashion'
  | 'Home & Living'
  | 'Phones & Tablets'
  | 'Health & Beauty';

export interface Product {
  id: number;
  name: string;
  category: Exclude<Category, 'All products'>;
  price: number;
  oldPrice: number;
  discountBadge: string;
  rating: number;
  description: string;
  image: string;
  stock?: number;
  isFlashSale?: boolean;
}

export interface PromotionSlide {
  eyebrow: string;
  titleLines: [string, string];
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
}

export const WHATSAPP_NUMBER = '254112268873';
export const WHATSAPP_DISPLAY = '+254 112 268 873';
export const SUPPORT_EMAIL = 'hello@sokohub.co.ke';

export const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23f1f1f2'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='22' fill='%2375757a'%3EImage unavailable%3C/text%3E%3C/svg%3E";

export const CATEGORIES: Category[] = [
  'All products',
  'Electronics',
  'Fashion',
  'Home & Living',
  'Phones & Tablets',
  'Health & Beauty',
];

export const PROMOTIONS: PromotionSlide[] = [
  {
    eyebrow: 'A better kind of everyday',
    titleLines: ['Good finds.', 'Great prices.'],
    description:
      'Fresh picks for your home, your style and everything in between.',
    ctaLabel: 'Shop the deals',
    ctaHref: '/shop',
    image:
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1000&q=80&auto=format&fit=crop',
    alt: 'Fresh everyday essentials',
  },
  {
    eyebrow: 'Small upgrades, big difference',
    titleLines: ['Make room', 'for better.'],
    description:
      'Thoughtful home and tech finds for the way you live now.',
    ctaLabel: 'Explore home & tech',
    ctaHref: '/shop?category=Home+%26+Living',
    image:
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000&q=80&auto=format&fit=crop',
    alt: 'Warm, considered home details',
  },
  {
    eyebrow: 'Your next favorite is here',
    titleLines: ['Style that', 'goes places.'],
    description: 'Everyday pieces, easy prices. Find your new go-to.',
    ctaLabel: 'Shop fashion',
    ctaHref: '/shop?category=Fashion',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=80&auto=format&fit=crop',
    alt: 'A curated fashion edit',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Soundcore Life Q20 Wireless Headphones',
    category: 'Electronics',
    price: 5499,
    oldPrice: 7999,
    discountBadge: '-31%',
    rating: 4.7,
    description:
      'Settle into your music with comfortable over-ear cushions, active noise cancellation and up to 40 hours of listening time.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Classic Leather Crossbody Bag',
    category: 'Fashion',
    price: 2890,
    oldPrice: 4200,
    discountBadge: '-31%',
    rating: 4.5,
    description:
      'A timeless everyday crossbody with a roomy interior, adjustable strap and a refined leather finish.',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Ceramic Pour-Over Coffee Set',
    category: 'Home & Living',
    price: 1850,
    oldPrice: 2500,
    discountBadge: '-26%',
    rating: 4.8,
    description:
      'Make a slow morning ritual with a glazed ceramic dripper and matching cup, crafted for a smooth pour-over.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Samsung Galaxy A15 128GB',
    category: 'Phones & Tablets',
    price: 18999,
    oldPrice: 21999,
    discountBadge: '-14%',
    rating: 4.6,
    description:
      'A bright 6.5-inch display, dependable all-day battery and generous storage make this an easy everyday phone.',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Daily Glow Vitamin C Serum',
    category: 'Health & Beauty',
    price: 1399,
    oldPrice: 1899,
    discountBadge: '-26%',
    rating: 4.4,
    description:
      'A lightweight daily serum formulated with vitamin C to leave skin feeling fresh, hydrated and luminous.',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    price: 3299,
    oldPrice: 4499,
    discountBadge: '-27%',
    rating: 4.6,
    description:
      'Take room-filling sound outdoors with a compact, splash-resistant speaker and a long-lasting rechargeable battery.',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 7,
    name: 'Everyday Cotton Oversized Tee',
    category: 'Fashion',
    price: 1190,
    oldPrice: 1600,
    discountBadge: '-26%',
    rating: 4.3,
    description:
      'An easy, relaxed-fit cotton tee with a soft hand feel. Pair it with denim or your favorite weekend layers.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 8,
    name: 'Woven Table Lamp with Linen Shade',
    category: 'Home & Living',
    price: 4750,
    oldPrice: 6200,
    discountBadge: '-23%',
    rating: 4.5,
    description:
      'Warm up a reading nook or bedside table with a natural woven base and a soft, diffused linen shade.',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 9,
    name: 'Lenovo Tab M10 10.1-inch Tablet',
    category: 'Phones & Tablets',
    price: 22999,
    oldPrice: 26999,
    discountBadge: '-15%',
    rating: 4.5,
    description:
      'A versatile tablet for video, reading and everyday browsing, featuring a vivid 10.1-inch display and stereo sound.',
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 10,
    name: 'Stainless Steel Insulated Bottle',
    category: 'Home & Living',
    price: 980,
    oldPrice: 1350,
    discountBadge: '-27%',
    rating: 4.7,
    description:
      'Keep your drink close through commutes and long days with double-wall insulation and a leak-resistant lid.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 11,
    name: 'Wireless Ergonomic Mouse',
    category: 'Electronics',
    price: 1599,
    oldPrice: 2199,
    discountBadge: '-27%',
    rating: 4.4,
    description:
      'A comfortable wireless mouse for a tidy desk setup, with precise tracking and a compact travel-friendly shape.',
    image:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 12,
    name: 'Everyday Running Sneakers',
    category: 'Fashion',
    price: 3890,
    oldPrice: 5200,
    discountBadge: '-25%',
    rating: 4.6,
    description:
      'Lightweight, cushioned sneakers made for brisk morning walks, errands and everyday movement.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 13,
    name: 'Nourishing Shea Body Butter',
    category: 'Health & Beauty',
    price: 890,
    oldPrice: 1200,
    discountBadge: '-26%',
    rating: 4.5,
    description:
      'A rich, comforting body butter with shea to help soften dry skin without a heavy, sticky finish.',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 14,
    name: 'Compact 2-Slice Toaster',
    category: 'Home & Living',
    price: 3499,
    oldPrice: 4699,
    discountBadge: '-26%',
    rating: 4.2,
    description:
      'A simple kitchen essential with adjustable browning, a removable crumb tray and a compact footprint.',
    image:
      'https://images.unsplash.com/photo-1585442242875-2d715094d47b?w=600&q=80&auto=format&fit=crop',
  },
];

export const FLASH_DEAL_STOCK = [23, 46, 31, 58, 18, 42, 27, 64] as const;

export function formatPrice(amount: number): string {
  return `KSh ${Number(amount).toLocaleString('en-KE')}`;
}

export function getProductById(id: number): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = PRODUCTS.filter(
    (item) => item.category !== product.category && item.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getReviewCount(rating: number): number {
  return Math.floor(rating * 13);
}
