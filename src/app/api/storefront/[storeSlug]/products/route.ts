import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ storeSlug: string }> }
) {
  try {
    const { storeSlug } = await params;

    const store = await prisma.store.findUnique({
      where: { slug: storeSlug },
    });

    if (!store) {
      return NextResponse.json({ error: 'Store not found' }, { status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');

    const where: Record<string, unknown> = {
      storeId: store.id,
      isArchived: false,
    };

    if (featured === 'true') {
      where.isFeatured = true;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (category) {
      where.categories = {
        some: { slug: category },
      };
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        categories: true,
        variants: true,
      },
      orderBy: { sortOrder: 'asc' },
    });

    const serialized = products.map((p) => ({
      ...p,
      basePrice: Number(p.basePrice),
      variants: p.variants.map((v) => ({
        ...v,
        price: Number(v.price),
      })),
    }));

    return NextResponse.json({ data: serialized });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
