import { Resend } from "resend";
import {
  orderConfirmationTemplate,
  orderReceivedTemplate,
  shippingUpdateTemplate,
  passwordResetTemplate,
  welcomeEmailTemplate,
} from "./email-templates";

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY is not defined in environment variables");
}

export const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "noreply@shopwire.com";

interface OrderItem {
  productName: string;
  variantName?: string;
  quantity: number;
  price: number;
  total: number;
}

interface OrderEmailData {
  orderNumber: string;
  orderId: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  shippingAddress: {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod?: string;
}

interface Customer {
  email: string;
  name: string;
}

interface Store {
  name: string;
  email: string;
  slug: string;
}

export async function sendOrderConfirmation(
  customer: Customer,
  order: OrderEmailData
): Promise<{ success: boolean; error?: string }> {
  try {
    const html = orderConfirmationTemplate(order, customer);

    await resend.emails.send({
      from: FROM_EMAIL,
      to: customer.email,
      subject: `Order Confirmation - ${order.orderNumber}`,
      html,
    });

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { success: false, error: errorMessage };
  }
}

export async function sendOrderReceived(
  store: Store,
  order: OrderEmailData,
  customer: Customer
): Promise<{ success: boolean; error?: string }> {
  try {
    const html = orderReceivedTemplate(order, store, customer);

    await resend.emails.send({
      from: FROM_EMAIL,
      to: store.email,
      subject: `New Order Received - ${order.orderNumber}`,
      html,
    });

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { success: false, error: errorMessage };
  }
}

export async function sendShippingUpdate(
  customer: Customer,
  order: OrderEmailData,
  trackingNumber: string,
  carrier?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const html = shippingUpdateTemplate(order, trackingNumber, carrier);

    await resend.emails.send({
      from: FROM_EMAIL,
      to: customer.email,
      subject: `Your Order Has Shipped - ${order.orderNumber}`,
      html,
    });

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { success: false, error: errorMessage };
  }
}

export async function sendPasswordReset(
  email: string,
  resetToken: string,
  baseUrl: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const resetLink = `${baseUrl}/reset-password?token=${resetToken}`;
    const html = passwordResetTemplate(resetLink);

    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Reset Your Password - Shopwire",
      html,
    });

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { success: false, error: errorMessage };
  }
}

export async function sendWelcomeEmail(
  email: string,
  userName: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const html = welcomeEmailTemplate(userName);

    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Welcome to Shopwire!",
      html,
    });

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { success: false, error: errorMessage };
  }
}
