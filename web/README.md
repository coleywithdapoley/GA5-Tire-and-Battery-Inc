# GA5 Tire and Battery — Website

Next.js marketing site for GA5 Tire and Battery Inc (monorepo `/web` folder).

## Develop

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

On macOS, if the default build fails locally, use `npm run build:webpack`.

## Vercel

- **Root Directory:** `web`
- **Framework Preset:** Next.js
- **Output Directory:** leave empty (do not set `.next` or `out`)

## Structure

- `src/app/` — App Router pages
- `src/components/` — UI and homepage sections
- `src/content/` — Business copy and services data
