import { eq } from 'drizzle-orm';
import { getDb } from '../src/db';
import { products, user } from '../src/db/schema';
import { PRODUCTS } from '../src/data/products';

async function seed() {
  const db = getDb();

  console.log('Seeding SokoHub products into Neon Postgres...');
  const existing = await db.select().from(products);

  if (existing.length === 0) {
    await db.insert(products).values(
      PRODUCTS.map((p, idx) => ({
        name: p.name,
        category: p.category,
        price: p.price,
        oldPrice: p.oldPrice,
        discountBadge: p.discountBadge,
        rating: p.rating,
        description: p.description,
        image: p.image,
        stock: 25,
        isFlashSale: idx < 8,
      }))
    );
    console.log(`Inserted ${PRODUCTS.length} SokoHub products.`);
  } else {
    console.log(`Products table already has ${existing.length} items — skipping product seed.`);
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (adminEmail) {
    const [existingAdmin] = await db
      .select()
      .from(user)
      .where(eq(user.email, adminEmail))
      .limit(1);

    if (existingAdmin) {
      await db
        .update(user)
        .set({ role: 'admin', emailVerified: true })
        .where(eq(user.id, existingAdmin.id));
      console.log(`Promoted ${adminEmail} to admin role.`);
    } else {
      console.log(
        `Note: Register with ${adminEmail} on /register, then re-run \`npm run db:seed\` (or it will auto-promote on signup) to grant admin access.`
      );
    }
  }

  console.log('Seed complete!');
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
