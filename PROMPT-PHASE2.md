# Shopwire — Phase 2: Complete the Backend

You are working on an EXISTING Next.js 15 e-commerce app called **Shopwire**. The frontend (UI pages, components, styling) is already built and working. The database schema is defined and migrated. But the **backend API routes were never created**, so the app is a visual shell with no functionality.

Your job: **Build the entire backend and wire it to the frontend.**

## What Already Exists (DO NOT recreate these)
-  — Full database schema with 15 tables (User, Store, Product, ProductVariant, Category, Customer, Order, OrderItem, etc.)
-  — Generated Prisma client
-  — Prisma client singleton (import as: )
-  — NextAuth v5 configuration with CredentialsProvider + PrismaAdapter
-  — Zod validation schemas for all entities
-  — TypeScript interfaces for all entities
-  — All UI components (admin sidebar, storefront header/footer, product cards, etc.)
-  — Admin dashboard pages (products, stores, orders, customers, categories, settings)
-  — Login and signup pages
-  — Public storefront pages (home, products, cart, checkout, account)
-  — Tailwind v4 CSS-first configuration (DO NOT modify)

## What You Must Build

### 1. NextAuth API Route Handler (CRITICAL)
Create  that re-exports from .

### 2. Signup API Route
Create :
- POST: Validate with Zod, hash password with bcryptjs, create User via Prisma
- Return user object (without password)

### 3. Store CRUD Routes: 
-  — GET (list stores), POST (create store)
-  — GET, PATCH, DELETE

### 4. Product CRUD Routes: 
-  — GET (list), POST (create with variants)
-  — GET, PATCH, DELETE

### 5. Category Routes: 
-  — GET, POST
-  — PATCH, DELETE

### 6. Order Routes: 
-  — GET (list with pagination)
-  — GET (detail), PATCH (update status)

### 7. Customer Routes: 
-  — GET (list)
-  — GET (detail with orders)

### 8. Analytics Route: 
- GET: Return totalRevenue, totalOrders, totalProducts, totalCustomers from Prisma aggregations

### 9. Public Storefront Routes: 
-  — GET (store info by slug)
-  — GET (public product listing with category filter)
-  — POST (create order with items)

### 10. Wire Frontend Pages to API
Update ALL dashboard pages to fetch real data from the API routes instead of using :
-  — Fetch analytics, show real stats
-  — Fetch products, wire create/edit/delete
-  — Fetch stores, wire CRUD
-  — Wire form to POST /api/stores
-  — Fetch orders
-  — Fetch customers
-  — Fetch categories, wire CRUD

### 11. Wire Auth Pages
-  — Replace console.log stub with actual  call
-  — Wire to POST /api/auth/signup, then auto-login

### 12. Wire Storefront Pages
- Fix async params: In Next.js 15,  is a Promise. Use  in client components or  in server components.
-  — Fetch store + featured products
-  — Fetch all products
-  — Wire to checkout API

### 13. Add Auth Middleware
Create  to protect  routes — redirect to  if not authenticated.

### 14. Move Integration Files
There's a  directory in the project root with integration files that were written to the wrong path. Move them:
-  → 
-  → 
-  → 
-  → 
-  → 
Rename any Weblinnk/weblinnk references to Shopwire/shopwire in the moved files.
Then delete the  directory.

### 15. Database Seed Script
Create  with:
- A test admin user (email: admin@shopwire.com, password: shopwire123)
- A sample store with slug demo-store
- 5-10 sample products with variants
- A few sample categories

## Technical Requirements

- **Next.js 15**:  is a Promise — always use  or 
- **Prisma**: Import from  (default export). The client is generated at 
- **API pattern**: Return  for success,  for errors
- **Validation**: Use Zod schemas from 
- **Auth**: Use NextAuth v5 patterns. Check  for session retrieval
- **Branding**: The app is called Shopwire everywhere (NOT Weblinnk)

## DO NOT
- Recreate or modify existing UI components (they work fine)
- Modify  (Tailwind v4 config is correct)
- Modify  (schema is complete)
- Install new dependencies (everything needed is already in package.json)
- Add any Weblinnk references anywhere
