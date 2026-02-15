import { z } from 'zod';

// Auth validation schemas
export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Store validation schemas
export const createStoreSchema = z.object({
  name: z.string().min(1, 'Store name is required'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  description: z.string().optional(),
  logo: z
    .string()
    .transform((val) => val === '' ? null : val)
    .pipe(z.string().url().nullable())
    .optional(),
  primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  fontFamily: z.string().optional(),
  // Theme & Design fields
  theme: z.string().optional(),
  heroStyle: z.enum(['gradient', 'video', 'image', 'minimal']).optional(),
  heroVideoUrl: z
    .string()
    .transform((val) => val === '' ? null : val)
    .pipe(z.string().url().nullable())
    .optional(),
  heroImageUrl: z
    .string()
    .transform((val) => val === '' ? null : val)
    .pipe(z.string().url().nullable())
    .optional(),
  heroTitle: z.string().nullable().optional(),
  heroSubtitle: z.string().nullable().optional(),
  layoutStyle: z.enum(['grid', 'bento', 'list', 'masonry']).optional(),
  accentColor: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  secondaryColor: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  fontHeading: z.string().optional(),
  fontBody: z.string().optional(),
  borderRadius: z.enum(['sharp', 'rounded', 'pill']).optional(),
  cardStyle: z.enum(['glass', 'solid', 'outline', 'floating']).optional(),
  showAnimations: z.boolean().optional(),
  customCss: z.string().nullable().optional(),
  isPublished: z.boolean().optional(),
});

export const updateStoreSchema = createStoreSchema.partial();

// Product validation schemas
export const createProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  description: z.string().optional(),
  basePrice: z.number().positive('Price must be positive'),
  images: z.array(z.string().url()).default([]),
  categoryIds: z.array(z.string()).default([]),
  isFeatured: z.boolean().optional(),
  isArchived: z.boolean().optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const reorderProductsSchema = z.object({
  productIds: z.array(z.string()),
});

// Product Variant validation schemas
export const createVariantSchema = z.object({
  sku: z.string().min(1, 'SKU is required'),
  name: z.string().min(1, 'Variant name is required'),
  price: z.number().positive('Price must be positive'),
  stockQty: z.number().int().min(0, 'Stock quantity must be non-negative'),
  images: z.array(z.string().url()).default([]),
  attributes: z.record(z.string()),
  isDefault: z.boolean().optional(),
});

export const updateVariantSchema = createVariantSchema.partial();

// Category validation schemas
export const createCategorySchema = z.object({
  name: z.string().min(1, 'Category name is required'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  description: z.string().optional(),
  image: z.string().url().optional(),
  parentId: z.string().optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

export const reorderCategoriesSchema = z.object({
  categoryIds: z.array(z.string()),
});

// Order validation schemas
export const updateOrderSchema = z.object({
  status: z.enum(['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled']),
});

// Checkout validation schema
export const checkoutSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      variantId: z.string().optional(),
      quantity: z.number().int().positive(),
    })
  ),
  shippingAddress: z.object({
    name: z.string().min(1),
    line1: z.string().min(1),
    line2: z.string().optional(),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().min(1),
    phone: z.string().optional(),
    isDefault: z.boolean().optional(),
  }),
  billingAddress: z.object({
    name: z.string().min(1),
    line1: z.string().min(1),
    line2: z.string().optional(),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().min(1),
    phone: z.string().optional(),
    isDefault: z.boolean().optional(),
  }),
  customerEmail: z.string().email(),
  customerName: z.string().optional(),
  customerPhone: z.string().optional(),
});

// Helper function to validate request body
export async function validateRequest<T>(
  req: Request,
  schema: z.ZodSchema<T>
): Promise<{ success: true; data: T } | { success: false; error: string }> {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    return { success: true, data };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', '),
      };
    }
    return { success: false, error: 'Invalid request body' };
  }
}
