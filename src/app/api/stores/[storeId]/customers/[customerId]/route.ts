import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { auth } from '@/lib/auth';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ storeId: string; customerId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { storeId, customerId } = await params;

    const store = await prisma.store.findFirst({
      where: { id: storeId, ownerId: session.user.id },
    });

    if (!store) {
      return NextResponse.json({ error: 'Store not found' }, { status: 404 });
    }

    const customer = await prisma.customer.findFirst({
      where: { id: customerId, storeId },
      include: {
        orders: {
          include: {
            items: {
              include: {
                product: true,
                variant: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        addresses: true,
      },
    });

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    return NextResponse.json({
      data: {
        ...customer,
        orders: customer.orders.map((o) => ({
          ...o,
          subtotal: Number(o.subtotal),
          shippingCost: Number(o.shippingCost),
          taxAmount: Number(o.taxAmount),
          discountAmount: Number(o.discountAmount),
          totalAmount: Number(o.totalAmount),
          items: o.items.map((i) => ({
            ...i,
            unitPrice: Number(i.unitPrice),
            totalPrice: Number(i.totalPrice),
            product: { ...i.product, basePrice: Number(i.product.basePrice) },
            variant: i.variant ? { ...i.variant, price: Number(i.variant.price) } : null,
          })),
        })),
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch customer' }, { status: 500 });
  }
}
