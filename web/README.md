# GA5 Tire and Battery — Website

Next.js marketing site for GA5 Tire and Battery Inc (monorepo `/web` folder).

Mobile roadside brand: Detroit & Metro Detroit · (248) 429-7615

## Develop

```bash
cd web
npm install
cp .env.example .env.local   # optional — add PayPal + Formspree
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
| `NEXT_PUBLIC_PAYPAL_URL` | PayPal.me or hosted button URL (https) |
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form id — emails request/contact submissions |

Without Formspree, forms still work in **demo mode** (no email). Without PayPal URL, the button falls back to `site.paypalHref` in `src/content/site.ts`.

Add the same keys in **Vercel → Project → Settings → Environment Variables** (Production + Preview), then redeploy.

### Formspree setup (2 minutes)

1. Create a free form at [formspree.io](https://formspree.io)
2. Point it at the shop email
3. Set `NEXT_PUBLIC_FORMSPREE_ID` to the form id

### PayPal setup

1. Create a [PayPal.me](https://www.paypal.me) link for the business
2. Set `NEXT_PUBLIC_PAYPAL_URL` to that full https URL

## Vercel

- **Root Directory:** `web`
- **Framework Preset:** Next.js
- **Output Directory:** leave empty (do not set `.next` or `out`)

## Structure

- `src/app/` — App Router pages
- `src/components/` — UI and page sections
- `src/content/` — Business copy, services, pricing
- `src/lib/integrations.ts` — PayPal / Formspree helpers
