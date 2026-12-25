import { eq } from 'drizzle-orm';
import { getDb } from '../src/db';
import { products, user } from '../src/db/schema';
import { PRODUCTS } from '../src/data/products';

/**
 * 100% ADDITIVE / NON-DESTRUCTIVE SEED SCRIPT
 * - Never deletes or overwrites products you edited or added via the Admin Dashboard.
 * - Only inserts starter catalog items whose name does not already exist in Neon Postgres.
 */
async function seed() {
  const db = getDb();

  console.log('Checking SokoHub catalog in Neon Postgres (non-destructive)...');
  const existing = await db.select({ name: products.name }).from(products);
  const existingNames = new Set(existing.map((p) => p.name.trim().toLowerCase()));

  const toInsert = PRODUCTS.filter(
    (p) => !existingNames.has(p.name.trim().toLowerCase())
  );

  if (toInsert.length > 0) {
    await db.insert(products).values(
      toInsert.map((p) => ({
        name: p.name,
        category: p.category,
        price: p.price,
        oldPrice: p.oldPrice,
        discountBadge: p.discountBadge,
        rating: p.rating,
        description: p.description,
        image: p.image,
        stock: p.stock ?? 25,
        isFlashSale: Boolean(p.isFlashSale),
      }))
    );
    console.log(
      `Added ${toInsert.length} new starter products (${existing.length} existing products preserved untouched).`
    );
  } else {
    console.log(
      `All starter products already exist (${existing.length} total in DB) — nothing overwritten.`
    );
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (adminEmail) {
    const [existingAdmin] = await db
      .select()
      .from(user)
      .where(eq(user.email, adminEmail))
      .limit(1);

    if (existingAdmin && existingAdmin.role !== 'admin') {
      await db
        .update(user)
        .set({ role: 'admin' })
        .where(eq(user.id, existingAdmin.id));
      console.log(`Promoted ${adminEmail} to admin role.`);
    }
  }

  console.log('Non-destructive seed complete!');
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
