import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { checkoutSchema } from '@/lib/validations';
import { generateOrderNumber } from '@/lib/utils';

export async function POST(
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

    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ') },
        { status: 400 }
      );
    }

    const { items, shippingAddress, billingAddress, customerEmail, customerName, customerPhone } = parsed.data;

    // Fetch products and calculate prices
    const productIds = items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, storeId: store.id },
      include: { variants: true },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json({ error: 'One or more products not found' }, { status: 400 });
    }

    // Calculate order totals
    let subtotal = 0;
    const orderItems: Array<{
      productId: string;
      variantId?: string;
      quantity: number;
      unitPrice: number;
      totalPrice: number;
    }> = [];

    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) continue;

      let unitPrice = Number(product.basePrice);

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (variant) {
          unitPrice = Number(variant.price);
        }
      }

      const totalPrice = unitPrice * item.quantity;
      subtotal += totalPrice;

      orderItems.push({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        unitPrice,
        totalPrice,
      });
    }

    const shippingCost = 0;
    const taxAmount = 0;
    const totalAmount = subtotal + shippingCost + taxAmount;

    // Create or find customer
    let customer = await prisma.customer.findUnique({
      where: { storeId_email: { storeId: store.id, email: customerEmail } },
    });

    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          email: customerEmail,
          name: customerName,
          phone: customerPhone,
          storeId: store.id,
        },
      });
    }

    // Create shipping address
    const shippingAddr = await prisma.address.create({
      data: {
        ...shippingAddress,
        customerId: customer.id,
      },
    });

    // Create billing address
    const billingAddr = await prisma.address.create({
      data: {
        ...billingAddress,
        customerId: customer.id,
      },
    });

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        storeId: store.id,
        customerId: customer.id,
        shippingAddressId: shippingAddr.id,
        billingAddressId: billingAddr.id,
        subtotal,
        shippingCost,
        taxAmount,
        totalAmount,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
        customer: true,
        shippingAddress: true,
        billingAddress: true,
      },
    });

    return NextResponse.json({
      data: {
        ...order,
        subtotal: Number(order.subtotal),
        shippingCost: Number(order.shippingCost),
        taxAmount: Number(order.taxAmount),
        discountAmount: Number(order.discountAmount),
        totalAmount: Number(order.totalAmount),
        items: order.items.map((i) => ({
          ...i,
          unitPrice: Number(i.unitPrice),
          totalPrice: Number(i.totalPrice),
          product: { ...i.product, basePrice: Number(i.product.basePrice) },
          variant: i.variant ? { ...i.variant, price: Number(i.variant.price) } : null,
        })),
      },
    }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
