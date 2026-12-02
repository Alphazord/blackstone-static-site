export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
}

/**
 * The eight product categories listed in the company profile, in profile order.
 * Names are exact. Do not expand MHO, MTO, 10 PPM or LDO, and do not add
 * descriptions, grades, specifications, origins or prices.
 */
export const products: readonly Product[] = [
  { id: "01", slug: "furnace-oil", name: "Furnace Oil" },
  { id: "02", slug: "mto", name: "MTO" },
  { id: "03", slug: "mho", name: "MHO" },
  { id: "04", slug: "sulphur", name: "Sulphur" },
  { id: "05", slug: "fuel-oil", name: "Fuel Oil" },
  { id: "06", slug: "10-ppm", name: "10 PPM" },
  { id: "07", slug: "ldo", name: "LDO" },
  { id: "08", slug: "aromatic-products", name: "Aromatic Products" },
] as const;

if (products.length !== 8) {
  throw new Error(`Expected 8 products, found ${products.length}`);
}
