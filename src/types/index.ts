// ============================================================================
// SHOPWIRE SHARED TYPES
// All TypeScript interfaces for the application
// ============================================================================

// User types
export interface User {
  id: string;
  email: string;
  passwordHash?: string | null;
  name?: string | null;
  image?: string | null;
  emailVerified?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// Store types
export interface Store {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logo?: string | null;
  primaryColor: string;
  fontFamily: string;
  customDomain?: string | null;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  ownerId: string;
  owner?: User;
  // Theme & Design
  theme: string;
  heroStyle: string;
  heroVideoUrl?: string | null;
  heroImageUrl?: string | null;
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  layoutStyle: string;
  accentColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  borderRadius: string;
  cardStyle: string;
  showAnimations: boolean;
  customCss?: string | null;
}

export interface StoreTheme {
  primaryColor: string;
  fontFamily: string;
  theme: string;
  heroStyle: string;
  heroVideoUrl?: string | null;
  heroImageUrl?: string | null;
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  layoutStyle: string;
  accentColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  borderRadius: string;
  cardStyle: string;
  showAnimations: boolean;
  customCss?: string | null;
}

// Category types
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  parentId?: string | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  storeId: string;
  children?: Category[];
  parent?: Category | null;
}

// Product types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  basePrice: number;
  images: string[];
  isFeatured: boolean;
  isArchived: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  storeId: string;
  store?: Store;
  variants?: ProductVariant[];
  categories?: Category[];
}

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  price: number;
  stockQty: number;
  images: string[];
  attributes: Record<string, string>;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
  productId: string;
  product?: Product;
}

export interface ProductWithRelations extends Product {
  variants: ProductVariant[];
  categories: Category[];
}

// Customer types
export interface Customer {
  id: string;
  email: string;
  name?: string | null;
  phone?: string | null;
  createdAt: Date;
  updatedAt: Date;
  storeId: string;
  store?: Store;
  orders?: Order[];
  addresses?: Address[];
}

export interface Address {
  id: string;
  name: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string | null;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
  customerId: string;
  customer?: Customer;
}

// Order types
export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  subtotal: number;
  shippingCost: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  currency: string;
  paymentIntentId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  storeId: string;
  store?: Store;
  customerId?: string | null;
  customer?: Customer | null;
  shippingAddressId?: string | null;
  shippingAddress?: Address | null;
  billingAddressId?: string | null;
  billingAddress?: Address | null;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  orderId: string;
  order?: Order;
  productId: string;
  product?: Product;
  variantId?: string | null;
  variant?: ProductVariant | null;
}

export interface OrderWithRelations extends Order {
  items: (OrderItem & {
    product: Product;
    variant?: ProductVariant | null;
  })[];
  customer?: Customer | null;
  shippingAddress?: Address | null;
  billingAddress?: Address | null;
}

// Shipping & Tax types
export interface ShippingZone {
  id: string;
  name: string;
  countries: string[];
  flatRate: number;
  freeAbove?: number | null;
  createdAt: Date;
  updatedAt: Date;
  storeId: string;
  store?: Store;
}

export interface TaxRate {
  id: string;
  name: string;
  rate: number;
  country: string;
  state?: string | null;
  createdAt: Date;
  updatedAt: Date;
  storeId: string;
  store?: Store;
}

// Cart types
export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  product: Product;
  variant?: ProductVariant;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
}

export interface CheckoutData {
  items: Array<{
    productId: string;
    variantId?: string;
    quantity: number;
  }>;
  shippingAddress: Omit<Address, 'id' | 'customerId' | 'createdAt' | 'updatedAt' | 'customer'>;
  billingAddress: Omit<Address, 'id' | 'customerId' | 'createdAt' | 'updatedAt' | 'customer'>;
  customerEmail: string;
  customerName?: string;
  customerPhone?: string;
}

// Analytics types
export interface AnalyticsOverview {
  totalRevenue: number;
  totalOrders: number;
  avgOrderValue: number;
  topProducts: Array<{
    product: Product;
    revenue: number;
    units: number;
  }>;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface AnalyticsFilters {
  from?: Date;
  to?: Date;
  interval?: 'day' | 'week' | 'month';
}

// API Response types
export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
}

export interface ApiError {
  error: string;
  details?: unknown;
}

// Form types
export interface ProductFormData {
  name: string;
  slug: string;
  description?: string;
  basePrice: number;
  images: string[];
  categoryIds: string[];
  isFeatured?: boolean;
  isArchived?: boolean;
}

export interface CategoryFormData {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
}

export interface StoreFormData {
  name: string;
  slug: string;
  description?: string;
  logo?: string;
  primaryColor?: string;
  fontFamily?: string;
  customDomain?: string;
}

export interface VariantFormData {
  sku: string;
  name: string;
  price: number;
  stockQty: number;
  images?: string[];
  attributes: Record<string, string>;
  isDefault?: boolean;
}

// Auth types
export interface SignUpData {
  email: string;
  password: string;
  name: string;
}

export interface LoginData {
  email: string;
  password: string;
}

// Pagination types
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalItems: number;
  };
}

// Filter types
export interface ProductFilters {
  category?: string;
  featured?: boolean;
  archived?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

export interface OrderFilters {
  status?: OrderStatus;
  from?: Date;
  to?: Date;
  customer?: string;
}

// Sort types
export type SortOrder = 'asc' | 'desc';

export interface SortOptions {
  field: string;
  order: SortOrder;
}

// Uploadthing types
export interface UploadedFile {
  url: string;
  key: string;
  name: string;
  size: number;
}
