# Black Stone Trading Company — Static Marketing Site

A five-page, fully responsive corporate website for Black Stone Trading Company,
built with Next.js (App Router) and exported as a fully static site.

**Pages:** `/` (Home), `/about`, `/products`, `/industries`, `/contact`

## ⚠️ Before you deploy — set the site URL

Canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph / Twitter metadata and
JSON-LD are all built from `NEXT_PUBLIC_SITE_URL`. If it is not set, they fall
back to `http://localhost:3000`, which will be wrong in production.

```bash
cp .env.example .env.local
# then edit .env.local and set the real production domain, e.g.
# NEXT_PUBLIC_SITE_URL=https://www.blackstonetrading.com
```

Rebuild after setting it — the value is inlined at build time.

## Commands

```bash
pnpm install        # install dependencies
pnpm dev            # local development server (runs via OpenNext Cloudflare dev)
pnpm lint           # ESLint
pnpm typecheck      # tsc --noEmit
pnpm build          # next build (compile check)
pnpm deploy         # opennextjs-cloudflare build + deploy to Cloudflare Workers
pnpm preview        # opennextjs-cloudflare build + local preview via wrangler
pnpm cf-typegen     # wrangler types → env.d.ts
```

## Deployment — Cloudflare Workers via OpenNext

The site deploys to [Cloudflare Workers](https://workers.cloudflare.com/) using
[OpenNext Cloudflare](https://github.com/opennextjs/opennextjs) (`@opennextjs/cloudflare`).
`next.config.ts` no longer uses `output: "export"`; the build output lives in
`.open-next/` and is published with `wrangler`.

```bash
pnpm install
pnpm deploy          # requires CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID
```

Locally:

```bash
pnpm preview         # build + serve via wrangler for final QA before deploy
```

GitHub Actions (`.github/workflows/deploy.yml`) deploys automatically on every
push to `main` after `pnpm lint && pnpm typecheck`. Add these secrets to the
repo (Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with Workers edit permissions
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID

### Before you deploy — set the site URL

Canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph / Twitter metadata and
JSON-LD are all built from `NEXT_PUBLIC_SITE_URL`. If it is not set, they fall
back to `http://localhost:3000`, which will be wrong in production.

```bash
cp .env.local.example .env.local
# then edit .env.local and set the real production domain, e.g.
# NEXT_PUBLIC_SITE_URL=https://www.blackstonetrading.com
```

Rebuild after setting it — the value is inlined at build time.

## Project structure

```
app/            # routes: page.tsx, about/, products/, industries/, contact/
                # plus layout.tsx, globals.css, sitemap.ts, robots.ts, not-found.tsx
components/     # layout/, sections/, cards/, form/, ui/
data/           # single source of truth for all company facts and labels
lib/            # enquiry validation + mailto builder, path helpers
public/images/  # brand, hero, product, industry and supply-network assets
```

All company facts (address, phone numbers, e-mail, products, supply markets,
industries) live in `data/` — edit them there, not in components.

## Contact form

The enquiry form validates client-side and then **prepares a `mailto:` draft**
in the visitor's own e-mail application. Nothing is stored, transmitted or
logged by the site, and the UI never claims that a message has been delivered.

## Fonts & assets

- Fonts (Barlow Condensed, Inter) are bundled locally via Fontsource — no
  remote font requests.
- All images are local files in `public/images/` — no remote images.

## Content notes (client confirmation required)

- **GSTIN** is stored in `data/company.ts` but intentionally not rendered on
  the site.
- Product images are illustrative artwork; the two real sulphur photographs
  are low-resolution (as supplied).
- "MHO", "MTO", "10 PPM" and "LDO" are shown with their exact profile labels
  and are not expanded into explanations.
- No Certificate of Analysis, stock levels, prices or dates are published.
