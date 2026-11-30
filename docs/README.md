# Black Stone Trading Company – Media Assets

## Install
From the `static-site/` project root, copy the **contents** of this folder into `public/images/`, preserving subfolders:

```bash
mkdir -p public/images
cp -R black-stone-media-assets/brand black-stone-media-assets/hero black-stone-media-assets/products black-stone-media-assets/industries black-stone-media-assets/supply-network black-stone-media-assets/social public/images/
```
(Optionally keep README.md, ASSET_MANIFEST.md and asset-manifest.json outside `public/`, e.g. in `docs/`.)

Resulting public paths, e.g. `/images/hero/home-hero.webp`, `/images/brand/black-stone-logo.png`, `/images/products/furnace-oil.webp`, `/images/products/sulphur-real-photos/sulphur-lumps-01.webp`, `/images/social/open-graph.png`.

## Important honesty notes
- `brand/` and `products/sulphur-real-photos/` are derived from the company profile PDF.
- Everything in `hero/`, `industries/`, the eight `products/*.webp` tiles and `supply-network/` is **illustrative artwork**, not photography of the company, its stock or facilities. Never caption it otherwise.
- No stock quantity, price or certificate is included.
- See ASSET_MANIFEST.md / asset-manifest.json for per-file details.
