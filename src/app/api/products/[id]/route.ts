import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '@/db';
import { products } from '@/db/schema';
import { getServerSession } from '@/lib/auth';
import { getProductByIdLive } from '@/lib/products-service';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const product = await getProductByIdLive(Number(id));
  if (!product) {
    return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    return NextResponse.json({ error: 'Invalid product ID.' }, { status: 400 });
  }

  try {
    const body = await request.json();
    const updates: Partial<typeof products.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (typeof body.name === 'string' && body.name.trim()) {
      updates.name = body.name.trim();
    }
    if (typeof body.category === 'string' && body.category.trim()) {
      updates.category = body.category.trim();
    }
    if (body.price !== undefined && Number.isFinite(Number(body.price))) {
      updates.price = Math.round(Number(body.price));
    }
    if (body.oldPrice !== undefined && Number.isFinite(Number(body.oldPrice))) {
      updates.oldPrice = Math.round(Number(body.oldPrice));
    }
    if (typeof body.discountBadge === 'string') {
      updates.discountBadge = body.discountBadge.trim();
    } else if (updates.price && updates.oldPrice && updates.oldPrice > updates.price) {
      updates.discountBadge = `-${Math.round(((updates.oldPrice - updates.price) / updates.oldPrice) * 100)}%`;
    }
    if (typeof body.description === 'string') {
      updates.description = body.description.trim();
    }
    if (typeof body.image === 'string' && body.image.trim()) {
      updates.image = body.image.trim();
    }
    if (body.stock !== undefined && Number.isFinite(Number(body.stock))) {
      updates.stock = Math.max(0, Math.round(Number(body.stock)));
    }
    if (typeof body.isFlashSale === 'boolean') {
      updates.isFlashSale = body.isFlashSale;
    }

    const db = getDb();
    const [updated] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, productId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error('[PATCH /api/products/[id]]', err);
    return NextResponse.json(
      { error: 'Failed to update product.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    return NextResponse.json({ error: 'Invalid product ID.' }, { status: 400 });
  }

  try {
    const db = getDb();
    const [deleted] = await db
      .delete(products)
      .where(eq(products.id, productId))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    return NextResponse.json({ deletedId: productId });
  } catch (err) {
    console.error('[DELETE /api/products/[id]]', err);
    return NextResponse.json(
      { error: 'Failed to delete product.' },
      { status: 500 }
    );
  }
}
