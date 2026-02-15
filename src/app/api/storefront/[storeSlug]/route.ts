import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ storeSlug: string }> }
) {
  try {
    const { storeSlug } = await params;

    const store = await prisma.store.findUnique({
      where: { slug: storeSlug, isPublished: true },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        logo: true,
        primaryColor: true,
        fontFamily: true,
        theme: true,
        heroStyle: true,
        heroVideoUrl: true,
        heroImageUrl: true,
        heroTitle: true,
        heroSubtitle: true,
        layoutStyle: true,
        accentColor: true,
        secondaryColor: true,
        fontHeading: true,
        fontBody: true,
        borderRadius: true,
        cardStyle: true,
        showAnimations: true,
        customCss: true,
        categories: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    if (!store) {
      return NextResponse.json({ error: 'Store not found' }, { status: 404 });
    }

    return NextResponse.json({ data: store });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch store' }, { status: 500 });
  }
}
