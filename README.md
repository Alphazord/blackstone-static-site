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
pnpm dev            # local development server (http://localhost:3000)
pnpm lint           # ESLint
pnpm typecheck      # tsc --noEmit
pnpm build          # static export → ./out
```

## Static export

`next.config.ts` sets:

- `output: "export"` — every route is pre-rendered to HTML in `./out`
- `trailingSlash: true` — `/about/`, `/products/`, … (hosting-friendly)
- `images.unoptimized: true` — no image optimizer/server runtime needed

Serve the result with any static file server:

```bash
pnpm build
npx serve out          # or: python3 -m http.server 4173 --directory out
```

The site needs **no server, no API routes and no database**.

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
