export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  price: number;
}

export interface TaxRate {
  rate: number;
  name?: string;
}

export interface ShippingZone {
  flatRate?: number;
  freeShippingThreshold?: number;
  ratePerItem?: number;
}

export interface DiscountCode {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minimumPurchase?: number;
}

function toNumber(value: number): number {
  return typeof value === 'number' ? value : Number(value);
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    const price = toNumber(item.price);
    return total + price * item.quantity;
  }, 0);
}

export function calculateTax(subtotal: number, taxRate: TaxRate): number {
  const rate = toNumber(taxRate.rate);
  return subtotal * rate;
}

export function calculateShipping(
  subtotal: number,
  shippingZone: ShippingZone,
  itemCount?: number
): number {
  if (
    shippingZone.freeShippingThreshold &&
    subtotal >= toNumber(shippingZone.freeShippingThreshold)
  ) {
    return 0;
  }

  if (shippingZone.ratePerItem && itemCount) {
    return toNumber(shippingZone.ratePerItem) * itemCount;
  }

  return shippingZone.flatRate ? toNumber(shippingZone.flatRate) : 0;
}

export function calculateTotal(
  subtotal: number,
  tax: number,
  shipping: number,
  discount: number = 0
): number {
  return Math.max(0, subtotal + tax + shipping - discount);
}

export function applyDiscount(
  subtotal: number,
  discountCode: DiscountCode
): number {
  if (
    discountCode.minimumPurchase &&
    subtotal < toNumber(discountCode.minimumPurchase)
  ) {
    return 0;
  }

  const value = toNumber(discountCode.value);

  if (discountCode.type === "percentage") {
    return subtotal * value;
  } else {
    return Math.min(value, subtotal);
  }
}

export function calculateOrderTotals(
  items: CartItem[],
  taxRate: TaxRate,
  shippingZone: ShippingZone,
  discountCode?: DiscountCode
): {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  itemCount: number;
} {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = calculateSubtotal(items);
  const discount = discountCode ? applyDiscount(subtotal, discountCode) : 0;
  const discountedSubtotal = subtotal - discount;
  const tax = calculateTax(discountedSubtotal, taxRate);
  const shipping = calculateShipping(discountedSubtotal, shippingZone, itemCount);
  const total = calculateTotal(discountedSubtotal, tax, shipping, 0);

  return {
    subtotal,
    tax,
    shipping,
    discount,
    total,
    itemCount,
  };
}

export function formatPrice(amount: number, currency: string = "USD"): string {
  const value = toNumber(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(value);
}

export function validateCartItems(items: CartItem[]): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!items || items.length === 0) {
    errors.push("Cart is empty");
  }

  items.forEach((item, index) => {
    if (!item.productId) {
      errors.push(`Item ${index + 1}: Missing product ID`);
    }
    if (item.quantity <= 0) {
      errors.push(`Item ${index + 1}: Invalid quantity (must be greater than 0)`);
    }
    if (toNumber(item.price) < 0) {
      errors.push(`Item ${index + 1}: Invalid price (cannot be negative)`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
}
