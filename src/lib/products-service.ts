import { asc, eq } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '@/db';
import { products as productsTable } from '@/db/schema';
import {
  PRODUCTS as STATIC_PRODUCTS,
  Product,
  Category,
} from '@/data/products';

function normalizeProduct(row: typeof productsTable.$inferSelect): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category as Exclude<Category, 'All products'>,
    price: row.price,
    oldPrice: row.oldPrice,
    discountBadge: row.discountBadge,
    rating: row.rating,
    description: row.description,
    image: row.image,
    stock: row.stock,
    isFlashSale: row.isFlashSale,
  };
}

export async function getAllProducts(): Promise<Product[]> {
  if (!isDatabaseConfigured()) {
    return STATIC_PRODUCTS;
  }
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(productsTable)
      .orderBy(asc(productsTable.id));
    if (rows.length === 0) {
      return STATIC_PRODUCTS;
    }
    return rows.map(normalizeProduct);
  } catch (err) {
    console.error('[products-service] Falling back to static products:', err);
    return STATIC_PRODUCTS;
  }
}

export async function getProductByIdLive(id: number): Promise<Product | undefined> {
  if (!Number.isInteger(id) || id <= 0) return undefined;
  if (!isDatabaseConfigured()) {
    return STATIC_PRODUCTS.find((p) => p.id === id);
  }
  try {
    const db = getDb();
    const [row] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, id))
      .limit(1);
    if (row) return normalizeProduct(row);
    return STATIC_PRODUCTS.find((p) => p.id === id);
  } catch (err) {
    console.error('[products-service] Falling back to static product:', err);
    return STATIC_PRODUCTS.find((p) => p.id === id);
  }
}

export async function getRelatedProductsLive(
  product: Product,
  limit = 4
): Promise<Product[]> {
  const all = await getAllProducts();
  const sameCategory = all.filter(
    (item) => item.category === product.category && item.id !== product.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = all.filter(
    (item) => item.category !== product.category && item.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
