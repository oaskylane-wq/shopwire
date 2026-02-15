import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { auth } from '@/lib/auth';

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

    const [revenueResult, totalOrders, totalProducts, totalCustomers] = await Promise.all([
      prisma.order.aggregate({
        where: { storeId, status: { not: 'cancelled' } },
        _sum: { totalAmount: true },
      }),
      prisma.order.count({ where: { storeId } }),
      prisma.product.count({ where: { storeId, isArchived: false } }),
      prisma.customer.count({ where: { storeId } }),
    ]);

    const totalRevenue = revenueResult._sum.totalAmount
      ? Number(revenueResult._sum.totalAmount)
      : 0;

    return NextResponse.json({
      data: {
        totalRevenue,
        totalOrders,
        totalProducts,
        totalCustomers,
        avgOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
