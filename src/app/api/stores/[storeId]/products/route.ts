import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { auth } from '@/lib/auth';
import { createProductSchema } from '@/lib/validations';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ storeId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { storeId } = await params;

    const store = await prisma.store.findFirst({
      where: { id: storeId, ownerId: session.user.id },
    });

    if (!store) {
      return NextResponse.json({ error: 'Store not found' }, { status: 404 });
    }

    const products = await prisma.product.findMany({
      where: { storeId },
      include: {
        categories: true,
        variants: true,
      },
      orderBy: { createdAt: 'desc' },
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

export async function POST(
  req: Request,
  { params }: { params: Promise<{ storeId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { storeId } = await params;

    const store = await prisma.store.findFirst({
      where: { id: storeId, ownerId: session.user.id },
    });

    if (!store) {
      return NextResponse.json({ error: 'Store not found' }, { status: 404 });
    }

    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ') },
        { status: 400 }
      );
    }

    const { categoryIds, ...productData } = parsed.data;

    const existingProduct = await prisma.product.findUnique({
      where: { storeId_slug: { storeId, slug: productData.slug } },
    });

    if (existingProduct) {
      return NextResponse.json(
        { error: 'A product with this slug already exists in this store' },
        { status: 409 }
      );
    }

    const product = await prisma.product.create({
      data: {
        ...productData,
        storeId,
        categories: categoryIds.length > 0
          ? { connect: categoryIds.map((id) => ({ id })) }
          : undefined,
      },
      include: {
        categories: true,
        variants: true,
      },
    });

    return NextResponse.json({
      data: {
        ...product,
        basePrice: Number(product.basePrice),
        variants: product.variants.map((v) => ({
          ...v,
          price: Number(v.price),
        })),
      },
    }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
