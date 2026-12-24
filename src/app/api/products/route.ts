import { NextRequest, NextResponse } from 'next/server';
import { getDb, isDatabaseConfigured } from '@/db';
import { products } from '@/db/schema';
import { getServerSession } from '@/lib/auth';
import { getAllProducts } from '@/lib/products-service';

export async function GET() {
  const list = await getAllProducts();
  return NextResponse.json({ products: list });
}

export async function POST(request: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Database is not configured.' },
      { status: 503 }
    );
  }

  const session = await getServerSession();
  if (!session || (session.user as { role?: string }).role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const name = String(body.name || '').trim();
    const category = String(body.category || '').trim();
    const price = Number(body.price);
    const oldPrice = Number(body.oldPrice || price);
    const description = String(body.description || '').trim();
    const image = String(body.image || '').trim();
    const stock = Number.isFinite(Number(body.stock)) ? Number(body.stock) : 25;
    const rating = Number.isFinite(Number(body.rating)) ? Number(body.rating) : 4.5;
    const isFlashSale = Boolean(body.isFlashSale);

    if (!name || !category || !Number.isFinite(price) || price <= 0 || !description || !image) {
      return NextResponse.json(
        { error: 'Please provide name, category, valid price, description, and image URL.' },
        { status: 400 }
      );
    }

    const discountPct =
      oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
    const discountBadge =
      String(body.discountBadge || '').trim() ||
      (discountPct > 0 ? `-${discountPct}%` : '');

    const db = getDb();
    const [created] = await db
      .insert(products)
      .values({
        name,
        category,
        price: Math.round(price),
        oldPrice: Math.round(Math.max(oldPrice, price)),
        discountBadge,
        rating,
        description,
        image,
        stock: Math.max(0, Math.round(stock)),
        isFlashSale,
      })
      .returning();

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/products]', err);
    return NextResponse.json(
      { error: 'Failed to create product.' },
      { status: 500 }
    );
  }
}
