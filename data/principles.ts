export interface BusinessPrinciple {
  readonly title: string;
  readonly description: string;
}

/**
 * The three business principles used on the Home and About pages.
 * Wording is limited to what the company profile supports — no metrics,
 * guarantees or customer claims.
 */
export const businessPrinciples: readonly BusinessPrinciple[] = [
  {
    title: "Dependable Sourcing",
    description:
      "A focus on dependable sourcing of petrochemical products for local and international markets.",
  },
  {
    title: "Professional Service",
    description:
      "Professional service as a core part of how we work with industrial buyers.",
  },
  {
    title: "Long-Term Relationships",
    description:
      "Business relationships built to last, in line with our promise of lasting partnerships.",
  },
] as const;
