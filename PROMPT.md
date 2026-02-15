# Shopwire - Phase 4: Store-Centric Architecture + Theme System

You are working on an EXISTING Next.js 15 e-commerce app called Shopwire. This is a MAJOR architectural restructuring. Currently, the admin dashboard has products/orders/customers/categories at the top level. The fundamental change: **everything must be nested under a store**. The store is the primary entity. Each store has its own dashboard, products, categories, orders, customers, AND its own visual theme for its public storefront.

## CRITICAL: Technical Context

- Next.js 15: `params` is a Promise — always use `React.use(params)` in client components or `await params` in server components
- Prisma: Import from `@/lib/db` (default export). Client at `src/generated/prisma`
- This project uses Prisma v7 with a driver adapter. The PrismaClient requires an adapter parameter. See `src/lib/db.ts` for how it's set up.
- After ANY schema change: run `npx prisma migrate dev --name <name>` then `npx prisma generate`
- API pattern: Return `{ data: ... }` for success, `{ error: ... }` for errors
- Auth: NextAuth v5 — use `auth()` from `@/lib/auth` in server components, `useSession()` from `next-auth/react` in client components
- Branding: "Shopwire" everywhere
- DO NOT modify `src/app/globals.css`
- DO NOT modify `src/middleware.ts`

## Part 1: Schema Update — Add Theme Fields to Store

Add these fields to the Store model in `prisma/schema.prisma`:

```prisma
model Store {
  // ... existing fields ...

  // Theme & Design
  theme           String   @default("modern-dark")     // Theme identifier
  heroStyle       String   @default("gradient")        // "gradient" | "video" | "image" | "minimal"
  heroVideoUrl    String?                               // URL for video hero if heroStyle is "video"
  heroImageUrl    String?                               // URL for image hero
  heroTitle       String?                               // Custom hero headline
  heroSubtitle    String?                               // Custom hero subtitle
  layoutStyle     String   @default("grid")            // "grid" | "bento" | "list" | "masonry"
  accentColor     String   @default("#8b5cf6")         // Replaces primaryColor
  secondaryColor  String   @default("#06b6d4")         // Secondary accent
  fontHeading     String   @default("Inter")           // Heading font
  fontBody        String   @default("Inter")           // Body font
  borderRadius    String   @default("rounded")         // "sharp" | "rounded" | "pill"
  cardStyle       String   @default("glass")           // "glass" | "solid" | "outline" | "floating"
  showAnimations  Boolean  @default(true)              // Enable scroll animations
  customCss       String?  @db.Text                    // Custom CSS overrides
}
```

After adding these fields, run the migration and regenerate the client.

## Part 2: Restructure Admin Dashboard — Store-Centric Navigation

### Current structure (WRONG):
```
/dashboard/            ← generic dashboard
/dashboard/products/   ← products across... what store?
/dashboard/orders/     ← orders across... what store?
/dashboard/stores/     ← store list
```

### New structure (CORRECT):
```
/dashboard/                              ← Store selector / overview of all stores
/dashboard/stores/new                    ← Create new store
/dashboard/stores/[storeId]/             ← Store dashboard (analytics for THIS store)
/dashboard/stores/[storeId]/products/    ← Products for THIS store
/dashboard/stores/[storeId]/products/new ← Create product for THIS store
/dashboard/stores/[storeId]/products/[productId] ← Edit product
/dashboard/stores/[storeId]/categories/  ← Categories for THIS store
/dashboard/stores/[storeId]/categories/[categoryId] ← Edit category
/dashboard/stores/[storeId]/orders/      ← Orders for THIS store
/dashboard/stores/[storeId]/orders/[orderId] ← Order detail
/dashboard/stores/[storeId]/customers/   ← Customers for THIS store
/dashboard/stores/[storeId]/customers/[customerId] ← Customer detail
/dashboard/stores/[storeId]/design/      ← Theme & design configurator (NEW)
/dashboard/stores/[storeId]/settings/    ← Store settings (name, slug, domain, etc.)
/dashboard/stores/[storeId]/edit/        ← Can redirect to settings
```

### Implementation Steps:

1. **Move existing pages** into the store-scoped structure:
   - `dashboard/products/page.tsx` → `dashboard/stores/[storeId]/products/page.tsx`
   - `dashboard/orders/page.tsx` → `dashboard/stores/[storeId]/orders/page.tsx`
   - `dashboard/customers/page.tsx` → `dashboard/stores/[storeId]/customers/page.tsx`
   - `dashboard/categories/page.tsx` → `dashboard/stores/[storeId]/categories/page.tsx`
   - `dashboard/settings/page.tsx` → `dashboard/stores/[storeId]/settings/page.tsx`

2. **Update all these pages** to:
   - Accept `params: Promise<{ storeId: string }>` and use `React.use(params)`
   - Use the storeId in all API calls (e.g., `/api/stores/${storeId}/products`)
   - Update all internal navigation links to include the storeId

3. **Create a store-scoped layout** at `dashboard/stores/[storeId]/layout.tsx`:
   - Sidebar navigation with links: Dashboard, Products, Categories, Orders, Customers, Design, Settings
   - Show current store name in the sidebar header
   - "View Store" button linking to `/${storeSlug}` (opens in new tab)
   - Back to "All Stores" link

4. **Update the main dashboard page** (`dashboard/page.tsx`):
   - Show a grid of all user's stores as cards
   - Each card shows: store name, slug, product count, order count, revenue
   - Click a store card → navigates to `/dashboard/stores/{storeId}`
   - "Create Store" button

5. **Delete the old top-level pages** that are now under stores:
   - Remove `dashboard/products/` (old location)
   - Remove `dashboard/orders/` (old location)
   - Remove `dashboard/customers/` (old location)
   - Remove `dashboard/categories/` (old location)
   - Remove `dashboard/settings/` (old location)

6. **Update the admin sidebar component** (likely in `src/components/`):
   - The main sidebar should show: Dashboard (all stores), then if inside a store, show store-specific nav
   - Or use a two-level approach: top-level shows stores, clicking a store shows its sub-nav

## Part 3: Store Design Configurator Page

Create: `src/app/(admin)/dashboard/stores/[storeId]/design/page.tsx`

This is the KEY new feature — a visual theme picker and customizer. It should have:

### Theme Selector (choose one of 7 themes)

Display as large, clickable preview cards:

1. **Modern Dark** (`modern-dark`) — Default. Dark backgrounds, glass morphism cards, violet accents. Clean and professional.
   - Preview: Dark zinc-900 bg, glass cards, violet-500 buttons

2. **Bento Grid** (`bento-grid`) — Modular box-based layout inspired by tech dashboards. Products displayed in varying-size tiles. Bold typography.
   - Preview: Grid of different-sized cards, some spanning 2 columns

3. **Dopamine Pop** (`dopamine-pop`) — Hyper-saturated neon colors, electric gradients, bold reds/pinks/blues. High energy, youthful.
   - Preview: Bright gradient bg, neon accent buttons, saturated product cards

4. **Organic Flow** (`organic-flow`) — Soft gradients, rounded shapes, glassmorphism, flowing curves. Natural and approachable.
   - Preview: Pastel gradients, pill-shaped buttons, organic blob shapes

5. **Bold Type** (`bold-type`) — Expressive typography as the hero. Oversized headlines, variable fonts, minimal graphics. Editorial feel.
   - Preview: Huge headlines, thin body text, minimal cards with big text

6. **Hand Crafted** (`hand-crafted`) — Hand-drawn accents, sketchy borders, handwriting fonts, warm earthy tones. Authentic and personal.
   - Preview: Cream/warm bg, sketchy borders, handwritten-style text

7. **Luxury Minimal** (`luxury-minimal`) — Clean white/cream backgrounds, serif fonts, lots of whitespace, subtle animations. High-end feel.
   - Preview: Light bg, serif headings, minimal product cards, gold accents

### Theme Customizer (below the selector)

After choosing a theme, show customization options:

- **Hero Style**: Dropdown — Gradient / Video Background / Image / Minimal
  - If Video: URL input for video
  - If Image: URL input for image
  - Custom headline and subtitle text fields
- **Product Layout**: Grid / Bento / List / Masonry
- **Accent Color**: Color picker (primary brand color)
- **Secondary Color**: Color picker
- **Heading Font**: Dropdown (Inter, Playfair Display, Space Grotesk, Caveat, Bebas Neue, Merriweather, Poppins)
- **Body Font**: Dropdown (Inter, Open Sans, Lora, Nunito, Source Sans Pro)
- **Border Radius**: Sharp / Rounded / Pill (visual toggle)
- **Card Style**: Glass / Solid / Outline / Floating (visual toggle)
- **Animations**: Toggle on/off
- **Custom CSS**: Monaco-style textarea for advanced users

### Live Preview

Include a preview section that shows a miniature mockup of the storefront with the selected theme applied. This can be a styled div that updates in real-time as the user changes settings.

### Save Button

PATCH to `/api/stores/${storeId}` with all the design fields.

## Part 4: Update Storefront to Use Store Theme

The public storefront pages under `src/app/(storefront)/[storeSlug]/` must now dynamically render based on the store's theme settings.

### Create a Theme Provider

Create `src/components/providers/theme-provider.tsx`:
- Fetches store theme data from API
- Provides theme context to all storefront pages
- Applies CSS variables based on theme settings

### Create Theme Stylesheets

Create `src/lib/themes.ts` with theme configurations:

```typescript
export const themes = {
  'modern-dark': {
    bg: 'bg-zinc-950',
    cardBg: 'bg-zinc-800/50 backdrop-blur-xl',
    text: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    border: 'border-zinc-700/50',
    // ... more classes
  },
  'bento-grid': {
    bg: 'bg-zinc-950',
    cardBg: 'bg-zinc-900',
    // Uses CSS grid with span-2 cards
    // ...
  },
  'dopamine-pop': {
    bg: 'bg-gradient-to-br from-fuchsia-950 via-purple-950 to-cyan-950',
    cardBg: 'bg-white/10 backdrop-blur-lg',
    text: 'text-white',
    // Neon accents, saturated colors
    // ...
  },
  'organic-flow': {
    bg: 'bg-gradient-to-br from-emerald-50 to-teal-50',
    cardBg: 'bg-white/70 backdrop-blur-xl',
    text: 'text-emerald-950',
    // Soft, rounded, organic
    // ...
  },
  'bold-type': {
    bg: 'bg-neutral-50',
    cardBg: 'bg-white',
    text: 'text-neutral-900',
    // Oversized typography, editorial
    // ...
  },
  'hand-crafted': {
    bg: 'bg-amber-50',
    cardBg: 'bg-white border-2 border-dashed border-amber-200',
    text: 'text-amber-950',
    // Hand-drawn feel, warm
    // ...
  },
  'luxury-minimal': {
    bg: 'bg-stone-50',
    cardBg: 'bg-white shadow-sm',
    text: 'text-stone-900',
    // Serif fonts, gold accents, lots of whitespace
    // ...
  },
};
```

### Update Storefront Layout

The storefront layout (`src/app/(storefront)/[storeSlug]/layout.tsx`) should:
1. Fetch the store data including theme settings
2. Apply the theme CSS variables and classes to the layout wrapper
3. Load Google Fonts dynamically based on the store's font choices
4. Pass theme data to header and footer components

### Update Storefront Pages

All storefront pages should use theme classes instead of hardcoded classes:
- `[storeSlug]/page.tsx` — Hero section adapts to heroStyle (gradient/video/image/minimal)
- `[storeSlug]/products/page.tsx` — Product grid uses layoutStyle (grid/bento/list/masonry)
- `[storeSlug]/products/[productId]/page.tsx` — Product detail uses theme colors/fonts
- `[storeSlug]/about/page.tsx`, `contact/page.tsx`, etc. — All use theme
- Header and footer components adapt to theme

### Bento Grid Layout (when layoutStyle is "bento")

Products display in a CSS grid where:
- First product spans 2 columns and 2 rows (featured/large)
- Other products alternate between 1x1 and 1x2 sizes
- Creates a visually dynamic, dashboard-like layout

### Scrollytelling Animations (when showAnimations is true)

Add intersection observer-based animations:
- Products fade/slide in as they scroll into view
- Hero section has parallax-like effect
- Category cards animate on hover
- Use CSS transitions + IntersectionObserver (no heavy libraries)

## Part 5: Update Store Creation Flow

The store creation page (`dashboard/stores/new/page.tsx`) should now include:

### Step 1: Basic Info
- Store name, slug (auto-generated from name), description

### Step 2: Choose Theme
- Show the 7 theme options as large visual preview cards
- User clicks to select one

### Step 3: Customize (optional)
- Quick customization: accent color, fonts, hero style
- "Customize later" option to skip

### Step 4: Create
- POST to API with all fields including theme

## Part 6: API Updates

Update the store PATCH endpoint (`/api/stores/[storeId]/route.ts`) to accept all the new theme fields.

Update the storefront API (`/api/storefront/[storeSlug]/route.ts`) to return theme data in the store response.

## What Files to Move/Create/Update

### MOVE (old → new):
- `dashboard/products/page.tsx` → `dashboard/stores/[storeId]/products/page.tsx`
- `dashboard/products/new/page.tsx` → `dashboard/stores/[storeId]/products/new/page.tsx`
- `dashboard/products/[productId]/page.tsx` → `dashboard/stores/[storeId]/products/[productId]/page.tsx`
- `dashboard/orders/page.tsx` → `dashboard/stores/[storeId]/orders/page.tsx`
- `dashboard/orders/[orderId]/page.tsx` → `dashboard/stores/[storeId]/orders/[orderId]/page.tsx`
- `dashboard/customers/page.tsx` → `dashboard/stores/[storeId]/customers/page.tsx`
- `dashboard/customers/[customerId]/page.tsx` → `dashboard/stores/[storeId]/customers/[customerId]/page.tsx`
- `dashboard/categories/page.tsx` → `dashboard/stores/[storeId]/categories/page.tsx`
- `dashboard/categories/[categoryId]/page.tsx` → `dashboard/stores/[storeId]/categories/[categoryId]/page.tsx`
- `dashboard/settings/page.tsx` → `dashboard/stores/[storeId]/settings/page.tsx`

### CREATE:
- `dashboard/stores/[storeId]/layout.tsx` — Store dashboard layout with sidebar
- `dashboard/stores/[storeId]/page.tsx` — Store-specific dashboard/analytics
- `dashboard/stores/[storeId]/design/page.tsx` — Theme configurator
- `src/lib/themes.ts` — Theme definitions
- `src/components/providers/theme-provider.tsx` — Storefront theme context

### UPDATE:
- `dashboard/page.tsx` — Become store overview/selector
- `dashboard/stores/new/page.tsx` — Add theme selection steps
- `dashboard/stores/[storeId]/edit/page.tsx` — Redirect to settings or merge
- All storefront pages — Use theme data instead of hardcoded styles
- `prisma/schema.prisma` — Add theme fields
- Store API routes — Accept/return theme fields
- Storefront header/footer components — Use theme data

### DELETE (after moving):
- `dashboard/products/` (old top-level)
- `dashboard/orders/` (old top-level)
- `dashboard/customers/` (old top-level)
- `dashboard/categories/` (old top-level)
- `dashboard/settings/` (old top-level)

## DO NOT
- Modify `src/app/globals.css`
- Modify `src/middleware.ts`
- Break existing API routes (keep backward compatibility while adding new routes)
- Add any "Weblinnk" references
- Leave any navigable link that results in a 404
- Use any npm packages not already installed (use CSS/vanilla JS for animations)

## IMPORTANT
- After schema changes, always run: `npx prisma migrate dev --name add_theme_fields` then `npx prisma generate`
- Test that `npx tsc --noEmit` passes with zero errors when done
- Make sure all internal links are updated to the new store-centric paths
- The sidebar navigation must clearly show which store you're managing
