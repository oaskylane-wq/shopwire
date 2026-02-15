# Shopwire — Lightweight Ecommerce Website Builder

A multi-tenant ecommerce platform that enables users to create, customize, and manage online stores through a simple CRM-style interface.

## Project Overview

Shopwire allows small businesses and individuals to launch ecommerce websites without technical knowledge. Each user can create multiple stores with unique subdomains (`{store-slug}.shopwire.com`), manage products with variants, process orders via Stripe, and customize their storefront theme.

## Tech Stack

- **Framework**: Next.js 15 (App Router) with TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (CSS-first config) + shadcn/ui
- **Database**: PostgreSQL via Prisma ORM
- **Authentication**: NextAuth.js v5 (credentials + Google OAuth)
- **File Uploads**: Uploadthing (product images, logos)
- **Payment Processing**: Stripe (checkout, webhooks)
- **Email**: Resend (order confirmations, notifications)
- **Drag & Drop**: @dnd-kit/core + @dnd-kit/sortable
- **Rich Text**: Tiptap (product descriptions)
- **Charts**: Recharts (analytics)
- **Icons**: Lucide React

## Architecture

### Multi-Tenant Design
- Each user can create multiple **Stores** (tenants)
- Each store has isolated data: products, orders, customers
- Stores are accessed via subdomain: `{store-slug}.shopwire.com`

### Database
- **Prisma v7** with PostgreSQL
- Schema at `prisma/schema.prisma`
- Client generated to `src/generated/prisma`
- Run `npx prisma migrate dev --name <name>` after schema changes
- Run `npx prisma generate` to regenerate client

### Tailwind v4 — CSS-First Configuration
**CRITICAL**: This project uses Tailwind CSS v4 which is CSS-first. There is **NO** `tailwind.config.js` or `tailwind.config.ts` file. All theme configuration is in `src/app/globals.css` using `@theme inline` blocks and CSS variables. Do NOT create a JavaScript/TypeScript tailwind config file.

To extend the theme, add CSS variables in `globals.css` under `:root` / `.dark` selectors and map them in the `@theme inline` block.

### Shared Types
- All TypeScript interfaces in `src/types/index.ts`
- Always import from `@/types`
- Order statuses: `pending | paid | processing | shipped | delivered | cancelled`

### API Routes
- All in `src/app/api/` using Next.js Route Handlers
- Return JSON: `{ data }` or `{ error }`
- **Validation**: All routes MUST validate input with Zod before Prisma calls
- Error handling: try/catch with proper HTTP status codes

## Coding Standards

### Style Rules
- **Dark mode ONLY** — use CSS variables from `globals.css`
- **Glass card style**: `bg-zinc-800/50 backdrop-blur-xl border border-zinc-700/50 rounded-xl`
- **Accent color**: `violet-500` (#8b5cf6) — buttons, links, active states
- **Text**: `text-zinc-100` (headings), `text-zinc-400` (body), `text-zinc-500` (muted)
- **Mobile-first responsive**: bottom tab nav on mobile, sidebar on desktop

### Code Rules
- TypeScript strict mode with explicit prop types
- Use `cn()` from `@/lib/utils` for conditional classNames
- Server components by default; add `"use client"` only when needed
- Named exports (no default exports except pages)
- No `console.log` in production code
- All API input validated with Zod
- Empty states for all lists/grids (show message instead of blank space)

### File Ownership (Agent Teams)

| Agent         | Owns                                                                 |
|---------------|----------------------------------------------------------------------|
| **Lead**      | Root config (`package.json`, `tsconfig.json`), `src/types/`, `src/lib/utils.ts`, `README.md` |
| **Backend**   | `src/app/api/**`, `src/lib/db.ts`, `src/lib/auth.ts`, `src/lib/validations.ts`, `prisma/schema.prisma` |
| **Frontend**  | `src/app/(admin)/**`, `src/app/(storefront)/**`, `src/app/(auth)/**`, `src/components/admin/**`, `src/components/storefront/**`, `src/app/layout.tsx` |
| **Integrations** | `src/lib/stripe.ts`, `src/lib/uploadthing.ts`, `src/lib/resend.ts`, `src/lib/email-templates.ts`, `src/lib/cart-utils.ts`, `src/app/api/uploadthing/route.ts` |
| **QA**        | No files (read-only for testing)                                     |

**Rules**:
- Agents must NOT modify files outside their ownership
- Shared files (`src/types/index.ts`, `src/lib/utils.ts`) are read-only — request changes from Lead
- Backend Agent MUST run `npx prisma migrate dev` and `npx prisma generate` after ANY schema change

## Agent Coordination

### Workflow
1. **Lead Agent**: Scaffold project → install deps → create types → spawn other agents
2. **Backend + Frontend + Integrations**: Work in parallel on owned files
3. **QA Agent**: Run tests → report failures → Lead routes fixes → repeat (max 3 loops)
4. **Lead Agent**: Final polish → README → confirm dev server runs

### QA Checklist
- [ ] `npm run build` succeeds (zero errors)
- [ ] `npm run lint` passes (warnings OK, errors not OK)
- [ ] `npm run dev` starts server at http://localhost:3000
- [ ] Admin panel loads (`/dashboard`)
- [ ] Auth pages load (`/login`, `/signup`)
- [ ] Create test store and verify storefront loads
- [ ] Browser console has zero errors
- [ ] Mobile responsive layout works
- [ ] Test product creation, category creation, order flow
- [ ] All API endpoints return valid JSON

### Communication
- Use team messaging (not file-based coordination)
- QA reports failures with **specific file paths and error messages**
- Lead assigns fix to owning agent based on file ownership table
- Agent fixes → QA re-tests → loop until clean (max 3 rounds)

## Key Decisions

- **PostgreSQL** for production-ready relational data
- **Subdomain routing** via Next.js dynamic routes (`[storeSlug]`)
- **Stripe Checkout** for PCI compliance (hosted checkout page)
- **Uploadthing** for simplified file uploads (no S3 setup)
- **Resend** for reliable transactional emails
- **Prisma** for type-safe database access
- **NextAuth.js v5** for authentication (supports credentials + OAuth)
- **@dnd-kit** for accessible drag-and-drop
- **Tiptap** for rich text editing (product descriptions)

## File Structure

```
shopwire/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/
│   │   ├── (admin)/            # Admin panel (dashboard, stores, products, orders, customers, settings)
│   │   ├── (auth)/             # Login, signup
│   │   ├── (storefront)/       # Customer-facing store pages
│   │   ├── api/                # API routes (stores, products, orders, checkout, webhooks)
│   │   ├── globals.css         # Tailwind v4 config (CSS-first)
│   │   └── layout.tsx
│   ├── components/
│   │   ├── admin/              # Admin UI components
│   │   ├── storefront/         # Storefront UI components
│   │   ├── ui/                 # shadcn/ui primitives
│   │   └── providers/          # React Context providers
│   ├── lib/
│   │   ├── db.ts               # Prisma client
│   │   ├── auth.ts             # NextAuth config
│   │   ├── stripe.ts           # Stripe client
│   │   ├── uploadthing.ts      # Uploadthing config
│   │   ├── resend.ts           # Resend client
│   │   ├── validations.ts      # Zod schemas
│   │   ├── email-templates.ts  # Email HTML
│   │   ├── cart-utils.ts       # Cart calculations
│   │   └── utils.ts            # Shared utilities (cn, formatters)
│   └── types/
│       └── index.ts            # All TypeScript interfaces
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
```

## Running the Project

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Set up database
npx prisma migrate dev --name init
npx prisma generate

# Start development server
npm run dev
# Open http://localhost:3000

# View database
npx prisma studio
# Open http://localhost:5555
```

## Development Commands

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint
- `npx prisma studio` — Database GUI
- `npx prisma migrate dev --name <name>` — Create migration
- `npx prisma generate` — Regenerate Prisma client