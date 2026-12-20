# GA5 Tire and Battery — Website

Next.js marketing site for GA5 Tire and Battery Inc (monorepo `/web` folder).

Mobile service: Inkster & The Box · (248) 429-7615

To change prices, offers, hours, or other shop text and publish the live site, follow [`CLIENT_HANDOFF.md`](../CLIENT_HANDOFF.md).

## Develop

```bash
cd web
npm install
cp .env.example .env.local   # optional — add Stripe + Formspree
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

On macOS, if the default build fails locally, use `npm run build:webpack`.

## Environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_...`) |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_...`) — server only, never `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` | Payment Link URL (`https://buy.stripe.com/...`) — preferred |
| `STRIPE_PRICE_ID` | Price id for Checkout when no Payment Link is set (`price_...`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for Checkout redirects |
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form id — emails request/contact submissions |

Without Formspree, forms still work in **demo mode** (no email). Without a Stripe Payment Link or Price id, the pay button cannot complete Checkout.

Add the same keys in **Vercel → Project → Settings → Environment Variables** (Production + Preview), then redeploy.

### Stripe setup

1. Join the GA5 Stripe account
2. Copy the publishable key (`pk_...`) and create a restricted secret key (`sk_...`) with the **One-time payments** template
3. Set both keys in Vercel
4. Prefer a **Payment Link** (Dashboard → Payment links). Set `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` to that URL  
   Or create a Product/Price and set `STRIPE_PRICE_ID` for hosted Checkout
5. Set `NEXT_PUBLIC_SITE_URL` to `https://www.ga5tireandbattery.com`
6. Redeploy

### Formspree setup (2 minutes)

1. Create a free form at [formspree.io](https://formspree.io)
2. Point it at the shop email
3. Set `NEXT_PUBLIC_FORMSPREE_ID` to the form id

## Vercel

- **Root Directory:** `web`
- **Framework Preset:** Next.js
- **Output Directory:** leave empty (do not set `.next` or `out`)
- A commit on `main` publishes [https://www.ga5tireandbattery.com](https://www.ga5tireandbattery.com). A pull request gets a Vercel preview link.

## Structure

- `src/app/` — App Router pages
- `src/components/` — UI and page sections
- `src/content/` — Business copy, services, pricing
- `src/lib/integrations.ts` — Stripe / Formspree helpers
