import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { auth } from '@/lib/auth';
import { createStoreSchema } from '@/lib/validations';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const stores = await prisma.store.findMany({
      where: { ownerId: session.user.id },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: {
            products: true,
            orders: true,
          },
        },
      },
    });

    return NextResponse.json({ data: stores });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch stores' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const parsed = createStoreSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ') },
        { status: 400 }
      );
    }

    const existingStore = await prisma.store.findUnique({
      where: { slug: parsed.data.slug },
    });

    if (existingStore) {
      return NextResponse.json(
        { error: 'A store with this slug already exists' },
        { status: 409 }
      );
    }

    const store = await prisma.store.create({
      data: {
        ...parsed.data,
        ownerId: session.user.id,
      },
    });

    return NextResponse.json({ data: store }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create store' }, { status: 500 });
  }
}
