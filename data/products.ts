export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly icon: string;
}

/**
 * The eight product categories listed in the company profile, in profile order.
 * Names are exact. Do not expand MHO, MTO, 10 PPM or LDO, and do not add
 * descriptions, grades, specifications, origins or prices.
 */
export const products: readonly Product[] = [
  { id: "01", slug: "furnace-oil", name: "Furnace Oil", icon: "Flame" },
  { id: "02", slug: "mto", name: "MTO", icon: "Droplet" },
  { id: "03", slug: "mho", name: "MHO", icon: "Ship" },
  { id: "04", slug: "sulphur", name: "Sulphur", icon: "Droplet" },
  { id: "05", slug: "fuel-oil", name: "Fuel Oil", icon: "FlameKeeper" },
  { id: "06", slug: "10-ppm", name: "10 PPM", icon: "Gauge" },
  { id: "07", slug: "ldo", name: "LDO", icon: "Fuel" },
  { id: "08", slug: "aromatic-products", name: "Aromatic Products", icon: "Flask" },
] as const;

if (products.length !== 8) {
  throw new Error(`Expected 8 products, found ${products.length}`);
}

/** Real photographs supplied in the company profile (sulphur lumps). */
export const sulphurPhotos = [
  {
    src: "/images/products/sulphur-real-photos/sulphur-lumps-01.webp",
    alt: "Sulphur lumps in a bulk bag (photograph from the company profile)",
    width: 674,
    height: 762,
  },
  {
    src: "/images/products/sulphur-real-photos/sulphur-lumps-02.webp",
    alt: "Sulphur lumps in a bulk bag, close view (photograph from the company profile)",
    width: 611,
    height: 778,
  },
] as const;
