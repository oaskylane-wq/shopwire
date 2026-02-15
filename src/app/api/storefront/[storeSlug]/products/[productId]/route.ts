import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ storeSlug: string; productId: string }> }
) {
  try {
    const { storeSlug, productId } = await params;

    const store = await prisma.store.findUnique({
      where: { slug: storeSlug },
    });

    if (!store) {
      return NextResponse.json({ error: 'Store not found' }, { status: 404 });
    }

    // Try finding by ID first, then by slug
    const product = await prisma.product.findFirst({
      where: {
        storeId: store.id,
        isArchived: false,
        OR: [{ id: productId }, { slug: productId }],
      },
      include: {
        categories: true,
        variants: true,
      },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({
      data: {
        ...product,
        basePrice: Number(product.basePrice),
        variants: product.variants.map((v) => ({
          ...v,
          price: Number(v.price),
        })),
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}
