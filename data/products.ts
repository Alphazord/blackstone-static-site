export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly image: string;
  readonly imageAlt: string;
}

const alt = (n: string): string => `Illustrative artwork representing ${n}`;

/**
 * The eight product categories listed in the company profile, in profile order.
 * Names are exact. Do not expand MHO, MTO, 10 PPM or LDO, and do not add
 * descriptions, grades, specifications, origins or prices.
 */
export const products: readonly Product[] = [
  { id: "01", slug: "sulphur", name: "Sulphur", image: "/images/products/sulphur.webp", imageAlt: alt("Sulphur") },
  { id: "02", slug: "furnace-oil", name: "Furnace Oil", image: "/images/products/furnace-oil.webp", imageAlt: alt("Furnace Oil") },
  { id: "03", slug: "fuel-oil", name: "Fuel Oil", image: "/images/products/fuel-oil.webp", imageAlt: alt("Fuel Oil") },
  { id: "04", slug: "mho", name: "MHO", image: "/images/products/mho.webp", imageAlt: alt("MHO") },
  { id: "05", slug: "mto", name: "MTO", image: "/images/products/mto.webp", imageAlt: alt("MTO") },
  { id: "06", slug: "10-ppm", name: "10 PPM", image: "/images/products/10-ppm.webp", imageAlt: alt("10 PPM") },
  { id: "07", slug: "ldo", name: "LDO", image: "/images/products/ldo.webp", imageAlt: alt("LDO") },
  { id: "08", slug: "aromatic-products", name: "Aromatic Products", image: "/images/products/aromatic-products.webp", imageAlt: alt("Aromatic Products") },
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
