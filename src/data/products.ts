export type Category =
  | 'All products'
  | 'TVs & Audio'
  | 'Appliances & Fridges'
  | 'Phones & Tablets'
  | 'Electronics & Computing'
  | 'Sports & Wheels'
  | 'Kitchen & Utensils'
  | 'Home & Living'
  | 'Clothing & Fashion'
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
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23eef2ff'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='22' fill='%23475569'%3EImage unavailable%3C/text%3E%3C/svg%3E";

export const CATEGORIES: Category[] = [
  'All products',
  'TVs & Audio',
  'Appliances & Fridges',
  'Phones & Tablets',
  'Electronics & Computing',
  'Sports & Wheels',
  'Kitchen & Utensils',
  'Home & Living',
  'Clothing & Fashion',
  'Health & Beauty',
];

export const PROMOTIONS: PromotionSlide[] = [
  {
    eyebrow: 'Kenya’s Modern Online Marketplace',
    titleLines: ['Smart Tech.', 'Honest Prices.'],
    description:
      '4K Smart TVs, double-door fridges, phones, and laptops delivered fast across Kenya.',
    ctaLabel: 'Shop TVs & Tech',
    ctaHref: '/shop?category=TVs+%26+Audio',
    image:
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1000&q=80&auto=format&fit=crop',
    alt: 'Modern living room with 4K Smart TV',
  },
  {
    eyebrow: 'Outdoor Fun & Fitness',
    titleLines: ['Ride More.', 'Move Free.'],
    description:
      'Mountain bicycles, kids tricycles, and adjustable inline skates built for Kenyan roads and estates.',
    ctaLabel: 'Explore Sports & Wheels',
    ctaHref: '/shop?category=Sports+%26+Wheels',
    image:
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1000&q=80&auto=format&fit=crop',
    alt: 'Mountain bicycle ready for outdoor riding',
  },
  {
    eyebrow: 'Upgrade Your Home & Kitchen',
    titleLines: ['Cook Better.', 'Live Smarter.'],
    description:
      'Non-stick sufuria sets, blenders, fridges, and everyday fashion essentials at real KSh value.',
    ctaLabel: 'Shop Kitchen & Home',
    ctaHref: '/shop?category=Kitchen+%26+Utensils',
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&q=80&auto=format&fit=crop',
    alt: 'Bright modern kitchen with cookware and appliances',
  },
];

export const PRODUCTS: Product[] = [
  // ── 1. TVs & Audio (4) ─────────────────────────────────────────────
  {
    id: 1,
    name: 'Hisense 43" 4K UHD Smart Frameless TV',
    category: 'TVs & Audio',
    price: 32999,
    oldPrice: 39500,
    discountBadge: '-16%',
    rating: 4.8,
    description:
      'Crisp 4K UHD resolution with VIDAA Smart OS, built-in Netflix & YouTube, Dolby Audio, and 3 HDMI ports — ideal for Kenyan living rooms.',
    image:
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80&auto=format&fit=crop',
    stock: 14,
    isFlashSale: true,
  },
  {
    id: 2,
    name: 'TCL 32" Full HD Android Smart TV',
    category: 'TVs & Audio',
    price: 16499,
    oldPrice: 19999,
    discountBadge: '-18%',
    rating: 4.6,
    description:
      'Slim metallic bezel 32-inch Android TV with Google Assistant, Chromecast built-in, and crystal-clear HD display.',
    image:
      'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=600&q=80&auto=format&fit=crop',
    stock: 22,
    isFlashSale: true,
  },
  {
    id: 3,
    name: 'Soundcore Life Q20 Wireless Headphones',
    category: 'TVs & Audio',
    price: 5499,
    oldPrice: 7999,
    discountBadge: '-31%',
    rating: 4.7,
    description:
      'Over-ear hybrid active noise cancelling headphones with memory foam earcups and up to 40 hours of playtime.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80&auto=format&fit=crop',
    stock: 30,
    isFlashSale: true,
  },
  {
    id: 4,
    name: 'JBL-Style Portable Bluetooth Speaker',
    category: 'TVs & Audio',
    price: 3499,
    oldPrice: 4800,
    discountBadge: '-27%',
    rating: 4.6,
    description:
      'Punchy bass, IPX6 splash resistance, and 12-hour rechargeable battery for house hangouts and road trips.',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80&auto=format&fit=crop',
    stock: 28,
    isFlashSale: false,
  },

  // ── 2. Appliances & Fridges (4) ────────────────────────────────────
  {
    id: 5,
    name: 'Ramtons 215L Double-Door Fridge (Silver)',
    category: 'Appliances & Fridges',
    price: 44500,
    oldPrice: 51999,
    discountBadge: '-14%',
    rating: 4.8,
    description:
      'Energy-saving R600a refrigerant double-door refrigerator with top freezer, toughened glass shelves, and vegetable crisper.',
    image:
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600&q=80&auto=format&fit=crop',
    stock: 9,
    isFlashSale: true,
  },
  {
    id: 6,
    name: 'Von 150L Fast-Freeze Chest Freezer',
    category: 'Appliances & Fridges',
    price: 29999,
    oldPrice: 34500,
    discountBadge: '-13%',
    rating: 4.7,
    description:
      'Low-noise deep freezer with removable storage basket, lockable lid, and power-outage cold retention up to 36 hours.',
    image:
      'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&q=80&auto=format&fit=crop',
    stock: 11,
    isFlashSale: false,
  },
  {
    id: 7,
    name: 'Bruhm 4-Burner Free-Standing Gas Cooker (50x50)',
    category: 'Appliances & Fridges',
    price: 23500,
    oldPrice: 27999,
    discountBadge: '-16%',
    rating: 4.6,
    description:
      '4 gas burners with auto-ignition, spacious gas oven with grill, glass top lid, and easy-clean enamel finish.',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80&auto=format&fit=crop',
    stock: 12,
    isFlashSale: false,
  },
  {
    id: 8,
    name: 'Mika 20L Digital Microwave Oven',
    category: 'Appliances & Fridges',
    price: 10999,
    oldPrice: 13500,
    discountBadge: '-19%',
    rating: 4.5,
    description:
      '700W digital microwave with express defrost, 6 auto-cook menus, child safety lock, and sleek mirror glass door.',
    image:
      'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&q=80&auto=format&fit=crop',
    stock: 19,
    isFlashSale: true,
  },

  // ── 3. Phones & Tablets (4) ────────────────────────────────────────
  {
    id: 9,
    name: 'Samsung Galaxy A15 128GB (4GB RAM)',
    category: 'Phones & Tablets',
    price: 18999,
    oldPrice: 22499,
    discountBadge: '-16%',
    rating: 4.7,
    description:
      'Vivid 6.5" Super AMOLED 90Hz display, 50MP triple camera, 5000mAh all-day battery, and 25W fast charging.',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80&auto=format&fit=crop',
    stock: 20,
    isFlashSale: true,
  },
  {
    id: 10,
    name: 'Xiaomi Redmi Note 13 256GB (8GB RAM)',
    category: 'Phones & Tablets',
    price: 24999,
    oldPrice: 28999,
    discountBadge: '-14%',
    rating: 4.8,
    description:
      '120Hz AMOLED display, 108MP pro-grade camera, Snapdragon processor, and 33W turbo charging included in the box.',
    image:
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80&auto=format&fit=crop',
    stock: 16,
    isFlashSale: false,
  },
  {
    id: 11,
    name: 'Tecno Spark 20 Pro 256GB',
    category: 'Phones & Tablets',
    price: 19499,
    oldPrice: 22999,
    discountBadge: '-15%',
    rating: 4.5,
    description:
      '108MP ultra-sensing camera, dual stereo speakers, 120Hz Hole Screen, and generous 256GB storage for photos and apps.',
    image:
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80&auto=format&fit=crop',
    stock: 24,
    isFlashSale: false,
  },
  {
    id: 12,
    name: 'Lenovo Tab M10 10.1-inch HD Tablet',
    category: 'Phones & Tablets',
    price: 22999,
    oldPrice: 26999,
    discountBadge: '-15%',
    rating: 4.6,
    description:
      'Versatile 10.1-inch IPS tablet with dual Dolby Atmos speakers, Kids Space mode, and long battery life for study or streaming.',
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80&auto=format&fit=crop',
    stock: 15,
    isFlashSale: false,
  },

  // ── 4. Electronics & Computing (4) ─────────────────────────────────
  {
    id: 13,
    name: 'HP Pavilion 15 Core i5 Laptop (8GB / 512GB SSD)',
    category: 'Electronics & Computing',
    price: 58999,
    oldPrice: 67500,
    discountBadge: '-13%',
    rating: 4.8,
    description:
      '15.6" Full HD anti-glare display, Intel Core i5 processor, fast 512GB NVMe SSD, and full-size backlit keyboard for work and school.',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80&auto=format&fit=crop',
    stock: 8,
    isFlashSale: true,
  },
  {
    id: 14,
    name: 'Oraimo 20,000mAh Fast-Charge Power Bank',
    category: 'Electronics & Computing',
    price: 2699,
    oldPrice: 3600,
    discountBadge: '-25%',
    rating: 4.7,
    description:
      'High-capacity dual-USB + USB-C power bank with LED battery indicator and multi-protect surge safety for reliable backup power.',
    image:
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80&auto=format&fit=crop',
    stock: 45,
    isFlashSale: false,
  },
  {
    id: 15,
    name: 'Wireless Ergonomic Optical Mouse',
    category: 'Electronics & Computing',
    price: 1599,
    oldPrice: 2199,
    discountBadge: '-27%',
    rating: 4.5,
    description:
      'Silent-click 2.4GHz wireless mouse with contoured grip, adjustable DPI, and USB nano receiver for tidy desk setups.',
    image:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80&auto=format&fit=crop',
    stock: 40,
    isFlashSale: false,
  },
  {
    id: 16,
    name: 'AMOLED Smart Fitness Watch (Bluetooth Calls)',
    category: 'Electronics & Computing',
    price: 4299,
    oldPrice: 5999,
    discountBadge: '-28%',
    rating: 4.6,
    description:
      'Track steps, heart rate, sleep, and receive WhatsApp notifications and Bluetooth calls right from your wrist.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80&auto=format&fit=crop',
    stock: 26,
    isFlashSale: false,
  },

  // ── 5. Sports & Wheels (4) — Bicycles, Tricycles, Inline Skates ────
  {
    id: 17,
    name: '26" Alloy Frame Mountain Bicycle (21-Speed)',
    category: 'Sports & Wheels',
    price: 18500,
    oldPrice: 22999,
    discountBadge: '-20%',
    rating: 4.8,
    description:
      'Lightweight alloy frame MTB with front suspension fork, 21-speed Shimano-style gears, and dual disc brakes for trails and estates.',
    image:
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80&auto=format&fit=crop',
    stock: 10,
    isFlashSale: true,
  },
  {
    id: 18,
    name: 'Kids 3-Wheel Steel Frame Tricycle (Ages 2–5)',
    category: 'Sports & Wheels',
    price: 5800,
    oldPrice: 7400,
    discountBadge: '-22%',
    rating: 4.7,
    description:
      'Sturdy wide-base kids tricycle with non-slip EVA wheels, rear storage basket, safety bell, and comfortable contoured seat.',
    image:
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80&auto=format&fit=crop',
    stock: 18,
    isFlashSale: false,
  },
  {
    id: 19,
    name: 'Adjustable Inline Roller Skates (LED Wheels)',
    category: 'Sports & Wheels',
    price: 6900,
    oldPrice: 8900,
    discountBadge: '-22%',
    rating: 4.7,
    description:
      'Size-adjustable inline skates with aluminum frame, ABEC-7 smooth bearings, breathable boot liner, and light-up PU wheels.',
    image:
      'https://images.unsplash.com/photo-1565992441121-4367c2967103?w=600&q=80&auto=format&fit=crop',
    stock: 21,
    isFlashSale: true,
  },
  {
    id: 20,
    name: 'Pro Cycling & Skating Helmet + Protective Pad Set',
    category: 'Sports & Wheels',
    price: 2450,
    oldPrice: 3200,
    discountBadge: '-23%',
    rating: 4.6,
    description:
      'Ventilated impact-resistant helmet bundled with knee, elbow, and wrist guards for safe skating and cycling.',
    image:
      'https://images.unsplash.com/photo-1557803175-2f8c4996e408?w=600&q=80&auto=format&fit=crop',
    stock: 32,
    isFlashSale: false,
  },

  // ── 6. Kitchen & Utensils (4) ──────────────────────────────────────
  {
    id: 21,
    name: '7-Piece Non-Stick Granite Sufuria Cookware Set',
    category: 'Kitchen & Utensils',
    price: 6499,
    oldPrice: 8500,
    discountBadge: '-24%',
    rating: 4.8,
    description:
      'Heavy-gauge PFOA-free granite non-stick pots and frying pan with tempered glass lids and heat-resistant handles.',
    image:
      'https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?w=600&q=80&auto=format&fit=crop',
    stock: 25,
    isFlashSale: true,
  },
  {
    id: 22,
    name: '24-Piece Stainless Steel Cutlery & Utensils Set',
    category: 'Kitchen & Utensils',
    price: 2499,
    oldPrice: 3400,
    discountBadge: '-26%',
    rating: 4.6,
    description:
      'Mirror-polished rust-resistant stainless steel dining set (6 forks, 6 knives, 6 tablespoons, 6 teaspoons) in a gift box.',
    image:
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600&q=80&auto=format&fit=crop',
    stock: 35,
    isFlashSale: false,
  },
  {
    id: 23,
    name: '1.7L Borosilicate Glass Electric Kettle',
    category: 'Kitchen & Utensils',
    price: 2199,
    oldPrice: 2950,
    discountBadge: '-25%',
    rating: 4.7,
    description:
      'Fast-boil 2200W cordless glass kettle with blue LED illumination, boil-dry protection, and 360° swivel base.',
    image:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&q=80&auto=format&fit=crop',
    stock: 29,
    isFlashSale: false,
  },
  {
    id: 24,
    name: 'Heavy-Duty 2-in-1 Countertop Blender & Grinder',
    category: 'Kitchen & Utensils',
    price: 3899,
    oldPrice: 5200,
    discountBadge: '-25%',
    rating: 4.6,
    description:
      'Unbreakable 1.5L jar blender with stainless steel 4-leaf blades plus dry mill attachment for spices, nuts, and smoothies.',
    image:
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&q=80&auto=format&fit=crop',
    stock: 23,
    isFlashSale: false,
  },

  // ── 7. Home & Living (4) ───────────────────────────────────────────
  {
    id: 25,
    name: 'Compact 2-Slice Stainless Steel Toaster',
    category: 'Home & Living',
    price: 3299,
    oldPrice: 4499,
    discountBadge: '-27%',
    rating: 4.4,
    description:
      '6 browning control levels, cancel/reheat/defrost buttons, and removable crumb tray for effortless Kenyan breakfasts.',
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=80&auto=format&fit=crop',
    stock: 24,
    isFlashSale: false,
  },
  {
    id: 26,
    name: 'Ceramic Pour-Over Coffee Dripper & Mug Set',
    category: 'Home & Living',
    price: 1850,
    oldPrice: 2500,
    discountBadge: '-26%',
    rating: 4.8,
    description:
      'Hand-glazed ceramic pour-over dripper with matching cup — crafted to bring out rich Kenyan AA coffee notes.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format&fit=crop',
    stock: 30,
    isFlashSale: false,
  },
  {
    id: 27,
    name: 'Woven Bedside Table Lamp with Linen Shade',
    category: 'Home & Living',
    price: 4650,
    oldPrice: 6100,
    discountBadge: '-24%',
    rating: 4.6,
    description:
      'Warm ambient lighting with a natural woven base and soft linen shade to elevate bedrooms and reading corners.',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80&auto=format&fit=crop',
    stock: 17,
    isFlashSale: false,
  },
  {
    id: 28,
    name: '1L Vacuum Insulated Stainless Steel Flask',
    category: 'Home & Living',
    price: 1150,
    oldPrice: 1550,
    discountBadge: '-26%',
    rating: 4.7,
    description:
      'Double-wall vacuum insulation keeps chai hot for 12 hours or water ice-cold for 24 hours with a leak-proof lid.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80&auto=format&fit=crop',
    stock: 50,
    isFlashSale: false,
  },

  // ── 8. Clothing & Fashion (4) ──────────────────────────────────────
  {
    id: 29,
    name: 'Everyday Cushioned Running Sneakers',
    category: 'Clothing & Fashion',
    price: 3890,
    oldPrice: 5200,
    discountBadge: '-25%',
    rating: 4.7,
    description:
      'Breathable knit upper with shock-absorbing sole designed for morning runs, commutes, and weekend errands.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format&fit=crop',
    stock: 28,
    isFlashSale: false,
  },
  {
    id: 30,
    name: 'Classic Leather Crossbody Bag',
    category: 'Clothing & Fashion',
    price: 2890,
    oldPrice: 4200,
    discountBadge: '-31%',
    rating: 4.6,
    description:
      'Structured everyday crossbody bag with zippered compartments, adjustable strap, and polished hardware.',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80&auto=format&fit=crop',
    stock: 22,
    isFlashSale: false,
  },
  {
    id: 31,
    name: 'Heavyweight 100% Cotton Oversized Tee',
    category: 'Clothing & Fashion',
    price: 1190,
    oldPrice: 1650,
    discountBadge: '-28%',
    rating: 4.5,
    description:
      'Relaxed-fit breathable combed cotton t-shirt with reinforced collar — pairs effortlessly with denim or joggers.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop',
    stock: 48,
    isFlashSale: false,
  },
  {
    id: 32,
    name: 'Classic Indigo Trucker Denim Jacket',
    category: 'Clothing & Fashion',
    price: 3450,
    oldPrice: 4600,
    discountBadge: '-25%',
    rating: 4.7,
    description:
      'Timeless mid-weight washed indigo denim jacket with chest flap pockets — ideal for chilly Nairobi mornings and evenings.',
    image:
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80&auto=format&fit=crop',
    stock: 20,
    isFlashSale: false,
  },

  // ── 9. Health & Beauty (4) ─────────────────────────────────────────
  {
    id: 33,
    name: 'Daily Glow Vitamin C Brightening Serum (30ml)',
    category: 'Health & Beauty',
    price: 1399,
    oldPrice: 1899,
    discountBadge: '-26%',
    rating: 4.6,
    description:
      'Lightweight vitamin C + hyaluronic acid daily serum for fresh, hydrated, and visibly even-toned skin.',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80&auto=format&fit=crop',
    stock: 36,
    isFlashSale: false,
  },
  {
    id: 34,
    name: 'Whipped Raw Shea Body Butter (250g)',
    category: 'Health & Beauty',
    price: 950,
    oldPrice: 1300,
    discountBadge: '-27%',
    rating: 4.6,
    description:
      'Deeply moisturizing natural shea butter infused with sweet almond oil that absorbs smoothly without greasiness.',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80&auto=format&fit=crop',
    stock: 42,
    isFlashSale: false,
  },
  {
    id: 35,
    name: 'Cordless Rechargeable Hair Clipper & Grooming Kit',
    category: 'Health & Beauty',
    price: 2799,
    oldPrice: 3800,
    discountBadge: '-26%',
    rating: 4.7,
    description:
      'Precision stainless steel T-blade trimmer with 4 guide combs, USB-C fast charging, and 180-minute runtime.',
    image:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80&auto=format&fit=crop',
    stock: 27,
    isFlashSale: false,
  },
  {
    id: 36,
    name: 'Hydrating Aloe & Tea Tree Facial Cleanser Duo',
    category: 'Health & Beauty',
    price: 1650,
    oldPrice: 2250,
    discountBadge: '-27%',
    rating: 4.5,
    description:
      'Gentle foaming cleanser and soothing toner set formulated to clear blemishes while keeping skin balanced.',
    image:
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80&auto=format&fit=crop',
    stock: 31,
    isFlashSale: false,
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
