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

const baseStyles = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    background-color: #09090b;
    color: #fafafa;
    margin: 0;
    padding: 0;
  }
  .container {
    max-width: 600px;
    margin: 0 auto;
    background-color: #18181b;
    border: 1px solid #27272a;
    border-radius: 12px;
    overflow: hidden;
  }
  .header {
    background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);
    padding: 32px 24px;
    text-align: center;
  }
  .header h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    color: #ffffff;
  }
  .content {
    padding: 32px 24px;
  }
  .content h2 {
    font-size: 20px;
    font-weight: 600;
    margin: 0 0 16px 0;
    color: #fafafa;
  }
  .content p {
    margin: 0 0 16px 0;
    line-height: 1.6;
    color: #a1a1aa;
  }
  .order-details {
    background-color: #27272a;
    border: 1px solid #3f3f46;
    border-radius: 8px;
    padding: 20px;
    margin: 24px 0;
  }
  .order-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    padding-bottom: 16px;
    border-bottom: 1px solid #3f3f46;
  }
  .order-header div {
    color: #a1a1aa;
    font-size: 14px;
  }
  .order-header strong {
    display: block;
    color: #fafafa;
    font-size: 16px;
    margin-top: 4px;
  }
  .item {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #3f3f46;
  }
  .item:last-child {
    border-bottom: none;
  }
  .item-details {
    flex: 1;
  }
  .item-name {
    font-weight: 600;
    color: #fafafa;
    margin-bottom: 4px;
  }
  .item-variant {
    font-size: 14px;
    color: #a1a1aa;
  }
  .item-quantity {
    color: #a1a1aa;
    margin-right: 16px;
  }
  .item-price {
    font-weight: 600;
    color: #fafafa;
  }
  .totals {
    margin-top: 24px;
    padding-top: 16px;
    border-top: 2px solid #3f3f46;
  }
  .total-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    color: #a1a1aa;
  }
  .total-row.grand-total {
    font-size: 18px;
    font-weight: 700;
    color: #fafafa;
    padding-top: 16px;
    border-top: 1px solid #3f3f46;
  }
  .shipping-address {
    background-color: #27272a;
    border: 1px solid #3f3f46;
    border-radius: 8px;
    padding: 20px;
    margin: 24px 0;
  }
  .shipping-address h3 {
    margin: 0 0 12px 0;
    font-size: 16px;
    font-weight: 600;
    color: #fafafa;
  }
  .shipping-address p {
    margin: 4px 0;
    color: #a1a1aa;
  }
  .button {
    display: inline-block;
    background-color: #8b5cf6;
    color: #ffffff;
    text-decoration: none;
    padding: 12px 32px;
    border-radius: 8px;
    font-weight: 600;
    margin: 16px 0;
  }
  .footer {
    background-color: #09090b;
    padding: 24px;
    text-align: center;
    color: #71717a;
    font-size: 14px;
    border-top: 1px solid #27272a;
  }
  .footer a {
    color: #8b5cf6;
    text-decoration: none;
  }
`;

export function orderConfirmationTemplate(
  order: OrderEmailData,
  customer: Customer
): string {
  const itemsHtml = order.items
    .map(
      (item) => `
    <div class="item">
      <div class="item-details">
        <div class="item-name">${item.productName}</div>
        ${item.variantName ? `<div class="item-variant">${item.variantName}</div>` : ""}
      </div>
      <div class="item-quantity">Qty: ${item.quantity}</div>
      <div class="item-price">$${item.total.toFixed(2)}</div>
    </div>
  `
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Order Confirmed!</h1>
        </div>
        <div class="content">
          <h2>Thank you for your order, ${customer.name}!</h2>
          <p>We've received your order and will send you a shipping confirmation email as soon as your order ships.</p>

          <div class="order-details">
            <div class="order-header">
              <div>
                Order Number
                <strong>${order.orderNumber}</strong>
              </div>
              <div>
                Order Date
                <strong>${order.date}</strong>
              </div>
            </div>

            ${itemsHtml}

            <div class="totals">
              <div class="total-row">
                <span>Subtotal</span>
                <span>$${order.subtotal.toFixed(2)}</span>
              </div>
              <div class="total-row">
                <span>Shipping</span>
                <span>$${order.shipping.toFixed(2)}</span>
              </div>
              <div class="total-row">
                <span>Tax</span>
                <span>$${order.tax.toFixed(2)}</span>
              </div>
              <div class="total-row grand-total">
                <span>Total</span>
                <span>$${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div class="shipping-address">
            <h3>Shipping Address</h3>
            <p>${order.shippingAddress.name}</p>
            <p>${order.shippingAddress.line1}</p>
            ${order.shippingAddress.line2 ? `<p>${order.shippingAddress.line2}</p>` : ""}
            <p>${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.postalCode}</p>
            <p>${order.shippingAddress.country}</p>
          </div>

          <p>If you have any questions, please don't hesitate to contact us.</p>
        </div>
        <div class="footer">
          <p>This is an automated email from Shopwire. Please do not reply to this email.</p>
          <p>&copy; ${new Date().getFullYear()} Shopwire. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function orderReceivedTemplate(
  order: OrderEmailData,
  store: Store,
  customer: Customer
): string {
  const itemsHtml = order.items
    .map(
      (item) => `
    <div class="item">
      <div class="item-details">
        <div class="item-name">${item.productName}</div>
        ${item.variantName ? `<div class="item-variant">${item.variantName}</div>` : ""}
      </div>
      <div class="item-quantity">Qty: ${item.quantity}</div>
      <div class="item-price">$${item.total.toFixed(2)}</div>
    </div>
  `
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Order Received</h1>
        </div>
        <div class="content">
          <h2>You have a new order for ${store.name}!</h2>
          <p>Customer: ${customer.name} (${customer.email})</p>

          <div class="order-details">
            <div class="order-header">
              <div>
                Order Number
                <strong>${order.orderNumber}</strong>
              </div>
              <div>
                Order Date
                <strong>${order.date}</strong>
              </div>
            </div>

            ${itemsHtml}

            <div class="totals">
              <div class="total-row">
                <span>Subtotal</span>
                <span>$${order.subtotal.toFixed(2)}</span>
              </div>
              <div class="total-row">
                <span>Shipping</span>
                <span>$${order.shipping.toFixed(2)}</span>
              </div>
              <div class="total-row">
                <span>Tax</span>
                <span>$${order.tax.toFixed(2)}</span>
              </div>
              <div class="total-row grand-total">
                <span>Total</span>
                <span>$${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div class="shipping-address">
            <h3>Shipping Address</h3>
            <p>${order.shippingAddress.name}</p>
            <p>${order.shippingAddress.line1}</p>
            ${order.shippingAddress.line2 ? `<p>${order.shippingAddress.line2}</p>` : ""}
            <p>${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.postalCode}</p>
            <p>${order.shippingAddress.country}</p>
          </div>

          <a href="https://${store.slug}.shopwire.com/admin/orders/${order.orderId}" class="button">View Order Details</a>
        </div>
        <div class="footer">
          <p>This is an automated notification from Shopwire.</p>
          <p>&copy; ${new Date().getFullYear()} Shopwire. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function shippingUpdateTemplate(
  order: OrderEmailData,
  trackingNumber: string,
  carrier?: string
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Your Order Has Shipped!</h1>
        </div>
        <div class="content">
          <h2>Good news! Your order is on its way.</h2>
          <p>Order ${order.orderNumber} has been shipped and is on its way to you.</p>

          <div class="order-details">
            <div class="order-header">
              <div>
                Tracking Number
                <strong>${trackingNumber}</strong>
              </div>
              ${
                carrier
                  ? `
              <div>
                Carrier
                <strong>${carrier}</strong>
              </div>
              `
                  : ""
              }
            </div>

            <div style="margin-top: 16px;">
              <h3 style="margin: 0 0 8px 0; color: #fafafa; font-size: 16px;">Shipping To:</h3>
              <p style="margin: 4px 0; color: #a1a1aa;">${order.shippingAddress.name}</p>
              <p style="margin: 4px 0; color: #a1a1aa;">${order.shippingAddress.line1}</p>
              ${order.shippingAddress.line2 ? `<p style="margin: 4px 0; color: #a1a1aa;">${order.shippingAddress.line2}</p>` : ""}
              <p style="margin: 4px 0; color: #a1a1aa;">${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.postalCode}</p>
              <p style="margin: 4px 0; color: #a1a1aa;">${order.shippingAddress.country}</p>
            </div>
          </div>

          <p>You can track your package using the tracking number above. If you have any questions, please don't hesitate to contact us.</p>
        </div>
        <div class="footer">
          <p>This is an automated email from Shopwire. Please do not reply to this email.</p>
          <p>&copy; ${new Date().getFullYear()} Shopwire. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function passwordResetTemplate(resetLink: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Reset Your Password</h1>
        </div>
        <div class="content">
          <h2>Password Reset Request</h2>
          <p>We received a request to reset your password. Click the button below to create a new password.</p>

          <a href="${resetLink}" class="button">Reset Password</a>

          <p style="margin-top: 24px;">This link will expire in 1 hour for security reasons.</p>
          <p>If you didn't request a password reset, you can safely ignore this email. Your password will not be changed.</p>

          <p style="margin-top: 24px; font-size: 14px; color: #71717a;">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${resetLink}" style="color: #8b5cf6; word-break: break-all;">${resetLink}</a>
          </p>
        </div>
        <div class="footer">
          <p>This is an automated email from Shopwire. Please do not reply to this email.</p>
          <p>&copy; ${new Date().getFullYear()} Shopwire. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function welcomeEmailTemplate(userName: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to Shopwire!</h1>
        </div>
        <div class="content">
          <h2>Hi ${userName},</h2>
          <p>Thanks for joining Shopwire! We're excited to help you build your online store.</p>

          <div class="order-details">
            <h3 style="margin: 0 0 16px 0; color: #fafafa; font-size: 18px;">Getting Started</h3>
            <p style="color: #a1a1aa; margin: 8px 0;">1. Create your first store</p>
            <p style="color: #a1a1aa; margin: 8px 0;">2. Add products and categories</p>
            <p style="color: #a1a1aa; margin: 8px 0;">3. Customize your storefront theme</p>
            <p style="color: #a1a1aa; margin: 8px 0;">4. Set up payment and shipping</p>
            <p style="color: #a1a1aa; margin: 8px 0;">5. Share your store with the world!</p>
          </div>

          <a href="https://shopwire.com/dashboard" class="button">Go to Dashboard</a>

          <p style="margin-top: 24px;">If you have any questions or need help getting started, our support team is here to help.</p>
        </div>
        <div class="footer">
          <p>Need help? <a href="https://shopwire.com/support">Visit our Help Center</a></p>
          <p>&copy; ${new Date().getFullYear()} Shopwire. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
