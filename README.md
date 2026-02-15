# Shopwire — Lightweight Ecommerce Website Builder

A modern, multi-tenant ecommerce platform that enables users to create, customize, and manage online stores through an intuitive CRM-style interface.

## Features

- **Multi-Tenant Architecture** - Each user can create multiple stores with unique subdomains
- **Product Management** - Full CRUD operations for products with variants, categories, and inventory tracking
- **Order Processing** - Complete order management with Stripe payment integration
- **Customer Management** - Track customers, addresses, and order history
- **Storefront** - Beautiful, responsive customer-facing store pages
- **Analytics Dashboard** - Revenue charts, top products, and key metrics
- **Theme Customization** - Visual theme editor for store branding
- **File Uploads** - Product images and store logos via Uploadthing
- **Email Notifications** - Order confirmations and updates via Resend

## Tech Stack

- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 (CSS-first configuration)
- **Database**: PostgreSQL via Prisma ORM
- **Authentication**: NextAuth.js v5 (credentials + Google OAuth)
- **Payments**: Stripe (checkout + webhooks)
- **File Uploads**: Uploadthing
- **Emails**: Resend
- **UI Components**: Custom components with Radix UI primitives
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Stripe account (for payments)
- Uploadthing account (for file uploads)
- Resend account (for emails)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd shopwire
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/shopwire"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="<generate-with-openssl-rand-base64-32>"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="<your-google-client-id>"
GOOGLE_CLIENT_SECRET="<your-google-client-secret>"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Uploadthing
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="<your-app-id>"

# Resend
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="noreply@shopwire.com"
```

4. **Set up the database**
```bash
# Run Prisma migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate
```

5. **Start the development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
shopwire/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── (admin)/           # Admin panel routes
│   │   ├── (auth)/            # Authentication pages
│   │   ├── (storefront)/      # Customer-facing store pages
│   │   ├── api/               # API routes
│   │   ├── globals.css        # Tailwind v4 config (CSS-first)
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/
│   │   ├── admin/             # Admin panel components
│   │   ├── storefront/        # Storefront components
│   │   ├── ui/                # Reusable UI components
│   │   └── providers/         # React Context providers
│   ├── lib/
│   │   ├── db.ts              # Prisma client
│   │   ├── auth.ts            # NextAuth configuration
│   │   ├── validations.ts     # Zod schemas
│   │   ├── stripe.ts          # Stripe client
│   │   ├── uploadthing.ts     # Uploadthing config
│   │   ├── resend.ts          # Resend email client
│   │   ├── email-templates.ts # Email HTML templates
│   │   ├── cart-utils.ts      # Cart calculations
│   │   └── utils.ts           # Shared utilities
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   └── generated/
│       └── prisma/            # Generated Prisma client
├── .env.example               # Example environment variables
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.js
├── tsconfig.json
└── README.md
```

## Database Schema

The application uses a comprehensive PostgreSQL database schema with the following main models:

- **User** - Authentication and user management
- **Store** - Multi-tenant store configuration
- **Product** - Product catalog with variants
- **ProductVariant** - Product options (size, color, etc.)
- **Category** - Hierarchical product categories
- **Customer** - Customer records per store
- **Address** - Shipping and billing addresses
- **Order** - Order records with line items
- **OrderItem** - Individual products in orders
- **ShippingZone** - Shipping rates by region
- **TaxRate** - Tax configuration by location

View the complete schema in `prisma/schema.prisma`.

## Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Database management
npx prisma studio              # Open Prisma Studio (database GUI)
npx prisma migrate dev         # Create and apply migrations
npx prisma generate            # Regenerate Prisma client
npx prisma db push             # Push schema changes without migration
npx prisma db seed             # Seed the database (if seed file exists)
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js 15:
- Railway
- Render
- AWS (Amplify, EC2, ECS)
- DigitalOcean App Platform
- Self-hosted (VPS with Node.js)

**Important**: Make sure to:
- Set all environment variables
- Run `npx prisma generate` during build
- Use a production PostgreSQL database

## Stripe Webhook Setup

1. Install Stripe CLI: `brew install stripe/stripe-cli/stripe`
2. Login: `stripe login`
3. Forward webhooks to local: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
4. Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET` in `.env.local`

For production, configure webhook endpoints in the Stripe Dashboard.

## Tailwind CSS v4 Configuration

This project uses **Tailwind CSS v4** which is CSS-first. There is NO `tailwind.config.js` file.

All theme configuration is in `src/app/globals.css` using `@theme inline` blocks and CSS variables.

To extend the theme, add CSS variables in `globals.css` under `:root` / `.dark` selectors.

## Design System

### Colors
- **Background**: zinc-950 (body), zinc-900 (panels)
- **Cards**: Glass effect with `bg-zinc-800/50 backdrop-blur-xl`
- **Primary**: violet-500 (#8b5cf6)
- **Text**: zinc-100 (headings), zinc-400 (body), zinc-500 (muted)
- **Borders**: zinc-700/50

### Typography
- **Font**: Inter (from next/font/google)
- **Headings**: font-semibold, text-zinc-100
- **Body**: font-normal, text-zinc-400

### Layout
- **Mobile**: Bottom navigation
- **Desktop**: Sidebar navigation
- **Breakpoints**: Tailwind defaults (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

## API Routes

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Stores
- `GET /api/stores` - List user's stores
- `POST /api/stores` - Create store
- `GET /api/stores/[storeId]` - Get store
- `PATCH /api/stores/[storeId]` - Update store
- `DELETE /api/stores/[storeId]` - Delete store

### Products
- `GET /api/stores/[storeId]/products` - List products
- `POST /api/stores/[storeId]/products` - Create product
- `GET /api/stores/[storeId]/products/[productId]` - Get product
- `PATCH /api/stores/[storeId]/products/[productId]` - Update product
- `DELETE /api/stores/[storeId]/products/[productId]` - Delete product

### Orders
- `GET /api/stores/[storeId]/orders` - List orders
- `GET /api/stores/[storeId]/orders/[orderId]` - Get order
- `PATCH /api/stores/[storeId]/orders/[orderId]` - Update order status

### Checkout
- `POST /api/storefront/[storeSlug]/checkout` - Create Stripe checkout session

### Webhooks
- `POST /api/webhooks/stripe` - Stripe webhook handler

## Contributing

This project was built as a demonstration of a modern ecommerce platform. Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation in `/docs` (if available)
- Review the CLAUDE.md file for development guidelines

## Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and deployment tools
- Prisma for the excellent ORM
- Stripe for payment processing
- Radix UI for accessible component primitives
- Tailwind CSS for the utility-first CSS framework
