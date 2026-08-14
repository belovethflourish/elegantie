# Elegantie

Premium fashion e-commerce for **Elegantie** — a luxury house for women, men, teenagers, and children.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn-style UI, Framer Motion, Swiper, Supabase, Zustand, Stripe, and Cloudinary.

## Stack

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS v4
- Supabase (Postgres, Auth, RLS)
- Stripe Checkout (card, Apple Pay, Google Pay via Stripe)
- Cloudinary-ready product imagery
- Zustand (cart, wishlist, compare, recently viewed)

## Local setup

```bash
npm install
cp .env.example .env.local
```

Fill `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable / anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin tasks (optional) |
| `STRIPE_SECRET_KEY` | Stripe secret |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable |
| `STRIPE_WEBHOOK_SECRET` | Checkout webhooks |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Image CDN |
| `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Signed uploads |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL |
| `ADMIN_EMAIL` | Document which account to promote |

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without live Stripe keys, checkout still creates a paid order in Supabase so the flow can be demonstrated.

## Database

Schema lives in `supabase/migrations/`. It has already been applied to the linked Supabase project, including:

- `users`, `profiles`, `categories`, `products`, `product_images`
- `cart_items`, `wishlists`, `wishlist_items`, `addresses`
- `orders`, `order_items`, `reviews`, `coupons`
- `newsletter_subscribers`, `recently_viewed`, `notifications`

Row Level Security is enabled. New Auth users automatically receive a `users` row, `profiles` row, and default wishlist.

### Promote an admin

After signing up:

```sql
update public.users
set role = 'admin'
where email = 'you@example.com';
```

Then visit `/admin`.

### Google login

1. Open [Authentication → URL Configuration](https://supabase.com/dashboard/project/tojhjvgbcdmzjzullvpi/auth/url-configuration).
2. Set **Site URL** to `https://elegantie.vercel.app`
3. Add **Redirect URLs**:
   - `https://elegantie.vercel.app/auth/callback`
   - `http://localhost:3000/auth/callback`
4. Open [Authentication → Providers → Google](https://supabase.com/dashboard/project/tojhjvgbcdmzjzullvpi/auth/providers).
5. Enable Google and paste your Google Cloud **Client ID** and **Client Secret**.
6. In Google Cloud Console, set the authorised redirect URI to:
   `https://tojhjvgbcdmzjzullvpi.supabase.co/auth/v1/callback`

The storefront already has a “Continue with Google” button on login and signup.

## Stripe

1. Create a Stripe account and copy test keys into `.env.local`.
2. Enable Apple Pay / Google Pay in Stripe Dashboard → Payment methods.
3. Webhook endpoint: `/api/stripe/webhook` for `checkout.session.completed`.

## Cloudinary

Store product images as Cloudinary URLs (or Unsplash during development). Paste the URL in Admin → Products.

## Deploy

### Vercel

1. Push this repo and import it in Vercel.
2. Add the same environment variables.
3. Set `NEXT_PUBLIC_SITE_URL` to the production domain.

### Supabase

The remote database is already migrated. To re-apply locally:

```bash
npx supabase db push
```

## Scripts

- `npm run dev` — development (Turbopack)
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint

## Architecture

```
src/
  app/                 App Router pages, APIs, SEO
  components/          UI, layout, product, home, admin
  lib/                 Supabase, validators, data, rate limit
  stores/              Zustand cart / wishlist / compare / UI
  types/               Shared TypeScript models
supabase/migrations/   Postgres schema
```

Coupon codes seeded: `ELEGANTIE10`, `WELCOME15`, `SUMMER25`.
