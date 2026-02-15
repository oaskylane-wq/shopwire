import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcryptjs';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const passwordHash = await hash('shopwire123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'admin@shopwire.com' },
    update: {},
    create: {
      email: 'admin@shopwire.com',
      name: 'Admin User',
      passwordHash,
      emailVerified: new Date(),
    },
  });
  console.log(`Created user: ${user.email}`);

  // Create demo store
  const store = await prisma.store.upsert({
    where: { slug: 'demo-store' },
    update: {},
    create: {
      name: 'Demo Store',
      slug: 'demo-store',
      description: 'A demo store with sample products to explore Shopwire features.',
      primaryColor: '#8b5cf6',
      fontFamily: 'Inter',
      isPublished: true,
      ownerId: user.id,
    },
  });
  console.log(`Created store: ${store.name}`);

  // Create categories
  const electronics = await prisma.category.upsert({
    where: { storeId_slug: { storeId: store.id, slug: 'electronics' } },
    update: {},
    create: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Gadgets, devices, and tech accessories',
      sortOrder: 0,
      storeId: store.id,
    },
  });

  const clothing = await prisma.category.upsert({
    where: { storeId_slug: { storeId: store.id, slug: 'clothing' } },
    update: {},
    create: {
      name: 'Clothing',
      slug: 'clothing',
      description: 'Apparel and fashion items',
      sortOrder: 1,
      storeId: store.id,
    },
  });

  const homeGarden = await prisma.category.upsert({
    where: { storeId_slug: { storeId: store.id, slug: 'home-garden' } },
    update: {},
    create: {
      name: 'Home & Garden',
      slug: 'home-garden',
      description: 'Home decor, furniture, and garden supplies',
      sortOrder: 2,
      storeId: store.id,
    },
  });

  const accessories = await prisma.category.upsert({
    where: { storeId_slug: { storeId: store.id, slug: 'accessories' } },
    update: {},
    create: {
      name: 'Accessories',
      slug: 'accessories',
      description: 'Bags, watches, and other accessories',
      sortOrder: 3,
      storeId: store.id,
    },
  });
  console.log('Created categories');

  // Create products
  const products = [
    {
      name: 'Wireless Bluetooth Headphones',
      slug: 'wireless-bluetooth-headphones',
      description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Features active noise cancellation, comfortable over-ear design, and crystal-clear audio.',
      basePrice: 79.99,
      isFeatured: true,
      categories: [electronics.id],
      variants: [
        { sku: 'WBH-BLK', name: 'Black', price: 79.99, stockQty: 50, attributes: { color: 'Black' } },
        { sku: 'WBH-WHT', name: 'White', price: 79.99, stockQty: 35, attributes: { color: 'White' } },
        { sku: 'WBH-BLU', name: 'Navy Blue', price: 84.99, stockQty: 20, attributes: { color: 'Navy Blue' } },
      ],
    },
    {
      name: 'Smart Watch Pro',
      slug: 'smart-watch-pro',
      description: 'Feature-packed smartwatch with health monitoring, GPS tracking, and a stunning AMOLED display. Water-resistant up to 50 meters.',
      basePrice: 199.99,
      isFeatured: true,
      categories: [electronics.id, accessories.id],
      variants: [
        { sku: 'SWP-40-BLK', name: '40mm Black', price: 199.99, stockQty: 25, attributes: { size: '40mm', color: 'Black' } },
        { sku: 'SWP-44-BLK', name: '44mm Black', price: 229.99, stockQty: 15, attributes: { size: '44mm', color: 'Black' } },
        { sku: 'SWP-44-SLV', name: '44mm Silver', price: 229.99, stockQty: 10, attributes: { size: '44mm', color: 'Silver' } },
      ],
    },
    {
      name: 'Classic Cotton T-Shirt',
      slug: 'classic-cotton-tshirt',
      description: 'Soft, breathable 100% organic cotton t-shirt. Perfect for everyday wear with a relaxed fit.',
      basePrice: 24.99,
      isFeatured: false,
      categories: [clothing.id],
      variants: [
        { sku: 'CCT-S-BLK', name: 'Small / Black', price: 24.99, stockQty: 100, attributes: { size: 'S', color: 'Black' } },
        { sku: 'CCT-M-BLK', name: 'Medium / Black', price: 24.99, stockQty: 80, attributes: { size: 'M', color: 'Black' } },
        { sku: 'CCT-L-BLK', name: 'Large / Black', price: 24.99, stockQty: 60, attributes: { size: 'L', color: 'Black' } },
        { sku: 'CCT-M-WHT', name: 'Medium / White', price: 24.99, stockQty: 70, attributes: { size: 'M', color: 'White' } },
      ],
    },
    {
      name: 'Minimalist Desk Lamp',
      slug: 'minimalist-desk-lamp',
      description: 'Elegant LED desk lamp with adjustable brightness and color temperature. USB-C charging port built into the base.',
      basePrice: 49.99,
      isFeatured: true,
      categories: [homeGarden.id],
      variants: [
        { sku: 'MDL-BLK', name: 'Matte Black', price: 49.99, stockQty: 40, attributes: { color: 'Matte Black' } },
        { sku: 'MDL-WHT', name: 'Matte White', price: 49.99, stockQty: 30, attributes: { color: 'Matte White' } },
      ],
    },
    {
      name: 'Premium Leather Wallet',
      slug: 'premium-leather-wallet',
      description: 'Handcrafted genuine leather bifold wallet with RFID blocking technology. Slim design with 8 card slots.',
      basePrice: 59.99,
      isFeatured: true,
      categories: [accessories.id],
      variants: [
        { sku: 'PLW-BRN', name: 'Brown', price: 59.99, stockQty: 45, attributes: { color: 'Brown' } },
        { sku: 'PLW-BLK', name: 'Black', price: 59.99, stockQty: 55, attributes: { color: 'Black' } },
        { sku: 'PLW-TAN', name: 'Tan', price: 64.99, stockQty: 20, attributes: { color: 'Tan' } },
      ],
    },
    {
      name: 'Denim Jacket',
      slug: 'denim-jacket',
      description: 'Classic denim jacket made from heavyweight selvedge denim. Vintage-inspired wash with modern tailoring.',
      basePrice: 89.99,
      isFeatured: false,
      categories: [clothing.id],
      variants: [
        { sku: 'DJ-S', name: 'Small', price: 89.99, stockQty: 30, attributes: { size: 'S' } },
        { sku: 'DJ-M', name: 'Medium', price: 89.99, stockQty: 40, attributes: { size: 'M' } },
        { sku: 'DJ-L', name: 'Large', price: 89.99, stockQty: 25, attributes: { size: 'L' } },
        { sku: 'DJ-XL', name: 'XL', price: 89.99, stockQty: 15, attributes: { size: 'XL' } },
      ],
    },
    {
      name: 'Portable Bluetooth Speaker',
      slug: 'portable-bluetooth-speaker',
      description: 'Waterproof portable speaker with 360-degree sound. 12-hour battery life and built-in microphone for calls.',
      basePrice: 39.99,
      isFeatured: false,
      categories: [electronics.id],
      variants: [
        { sku: 'PBS-BLK', name: 'Black', price: 39.99, stockQty: 60, attributes: { color: 'Black' } },
        { sku: 'PBS-RED', name: 'Red', price: 39.99, stockQty: 25, attributes: { color: 'Red' } },
        { sku: 'PBS-GRN', name: 'Forest Green', price: 39.99, stockQty: 20, attributes: { color: 'Forest Green' } },
      ],
    },
    {
      name: 'Ceramic Plant Pot Set',
      slug: 'ceramic-plant-pot-set',
      description: 'Set of 3 handmade ceramic plant pots in graduated sizes. Includes drainage holes and matching saucers.',
      basePrice: 34.99,
      isFeatured: true,
      categories: [homeGarden.id],
      variants: [
        { sku: 'CPP-WHT', name: 'White', price: 34.99, stockQty: 35, attributes: { color: 'White' }, isDefault: true },
        { sku: 'CPP-TER', name: 'Terracotta', price: 34.99, stockQty: 25, attributes: { color: 'Terracotta' } },
      ],
    },
  ];

  for (const p of products) {
    const existing = await prisma.product.findUnique({
      where: { storeId_slug: { storeId: store.id, slug: p.slug } },
    });

    if (!existing) {
      const product = await prisma.product.create({
        data: {
          name: p.name,
          slug: p.slug,
          description: p.description,
          basePrice: p.basePrice,
          isFeatured: p.isFeatured,
          images: [],
          storeId: store.id,
          categories: {
            connect: p.categories.map((id) => ({ id })),
          },
          variants: {
            create: p.variants.map((v) => ({
              sku: v.sku,
              name: v.name,
              price: v.price,
              stockQty: v.stockQty,
              images: [],
              attributes: v.attributes,
              isDefault: 'isDefault' in v ? v.isDefault : false,
            })),
          },
        },
      });
      console.log(`Created product: ${product.name}`);
    } else {
      console.log(`Product already exists: ${p.name}`);
    }
  }

  // Create a sample customer
  const customer = await prisma.customer.upsert({
    where: { storeId_email: { storeId: store.id, email: 'jane@example.com' } },
    update: {},
    create: {
      email: 'jane@example.com',
      name: 'Jane Smith',
      phone: '+1 (555) 123-4567',
      storeId: store.id,
    },
  });

  // Create sample address
  const address = await prisma.address.create({
    data: {
      name: 'Jane Smith',
      line1: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      isDefault: true,
      customerId: customer.id,
    },
  });

  // Create a sample order
  const headphones = await prisma.product.findUnique({
    where: { storeId_slug: { storeId: store.id, slug: 'wireless-bluetooth-headphones' } },
    include: { variants: true },
  });

  const wallet = await prisma.product.findUnique({
    where: { storeId_slug: { storeId: store.id, slug: 'premium-leather-wallet' } },
    include: { variants: true },
  });

  if (headphones && wallet) {
    const existingOrders = await prisma.order.findMany({ where: { storeId: store.id } });
    if (existingOrders.length === 0) {
      const order = await prisma.order.create({
        data: {
          orderNumber: 'SHW-20260214-001',
          status: 'paid',
          subtotal: 139.98,
          shippingCost: 0,
          taxAmount: 14.00,
          discountAmount: 0,
          totalAmount: 153.98,
          currency: 'usd',
          storeId: store.id,
          customerId: customer.id,
          shippingAddressId: address.id,
          billingAddressId: address.id,
          items: {
            create: [
              {
                quantity: 1,
                unitPrice: 79.99,
                totalPrice: 79.99,
                productId: headphones.id,
                variantId: headphones.variants[0]?.id,
              },
              {
                quantity: 1,
                unitPrice: 59.99,
                totalPrice: 59.99,
                productId: wallet.id,
                variantId: wallet.variants[0]?.id,
              },
            ],
          },
        },
      });
      console.log(`Created order: ${order.orderNumber}`);
    }
  }

  // Create shipping zone
  await prisma.shippingZone.upsert({
    where: { id: 'default-shipping' },
    update: {},
    create: {
      id: 'default-shipping',
      name: 'Domestic (US)',
      countries: ['US'],
      flatRate: 5.00,
      freeAbove: 50.00,
      storeId: store.id,
    },
  });

  // Create tax rate
  await prisma.taxRate.upsert({
    where: { id: 'default-tax' },
    update: {},
    create: {
      id: 'default-tax',
      name: 'US Sales Tax',
      rate: 10.00,
      country: 'US',
      storeId: store.id,
    },
  });

  console.log('Seeding complete!');
  console.log('');
  console.log('Test credentials:');
  console.log('  Email: admin@shopwire.com');
  console.log('  Password: shopwire123');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
