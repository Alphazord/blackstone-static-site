export interface Industry {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
}

export interface IndustryGroupData {
  readonly slug: string;
  readonly title: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly industries: readonly Industry[];
}

const i = (n: number, slug: string, name: string): Industry => ({
  id: String(n).padStart(2, "0"),
  slug,
  name,
});

/**
 * All fourteen sectors listed in the company profile.
 * Grouping is a presentation device only — the industry labels themselves are
 * the profile's exact wording and must not be renamed, merged or expanded.
 * `id` numbers follow the profile's order (1 Aluminium … 14 Fertilizer units).
 */
export const industryGroups: readonly IndustryGroupData[] = [
  {
    slug: "heavy-industry",
    title: "Heavy Industry & Manufacturing",
    image: "/images/industries/heavy-manufacturing.webp",
    imageAlt: "Illustrative artwork of heavy industrial manufacturing at dusk",
    industries: [
      i(1, "aluminium-industry", "Aluminium industry"),
      i(2, "steel-factories", "Steel factories"),
      i(6, "cement-plants", "Cement plants"),
      i(7, "glass-ceramic-industries", "Glass & ceramic industries"),
    ],
  },
  {
    slug: "energy-utilities",
    title: "Energy & Utilities",
    image: "/images/industries/energy-utilities.webp",
    imageAlt: "Illustrative artwork of a power plant, pylons and a tanker",
    industries: [
      i(5, "thermal-power-plants", "Thermal power plants"),
      i(8, "marine-ship-bunker-fuel", "Marine / ship bunker fuel"),
      i(12, "dual-fuel-industrial-systems", "Dual-fuel industrial systems"),
    ],
  },
  {
    slug: "chemical-process",
    title: "Chemical & Process Industries",
    image: "/images/industries/chemical-process.webp",
    imageAlt: "Illustrative artwork of process columns and pipe racks",
    industries: [
      i(4, "pharmaceutical-industry", "Pharmaceutical industry"),
      i(11, "chemical-industries", "Chemical industries"),
      i(13, "polymer-plants", "Polymer plants"),
      i(14, "fertilizer-units", "Fertilizer units"),
    ],
  },
  {
    slug: "other-applications",
    title: "Other Industrial Applications",
    image: "/images/industries/process-manufacturing.webp",
    imageAlt: "Illustrative artwork of factory roofs, silos and chimneys",
    industries: [
      i(3, "biscuit-factories", "Biscuit factories"),
      i(9, "textile-dyeing-finishing-steam-generation", "Textile dyeing, finishing & steam generation"),
      i(10, "paper-mills", "Paper mills"),
    ],
  },
] as const;

/** All industries flattened and ordered by profile number. */
export const allIndustries: readonly Industry[] = industryGroups
  .flatMap((group) => group.industries)
  .slice()
  .sort((a, b) => a.id.localeCompare(b.id));

/** Six representative sectors shown in the homepage preview. */
export const homePreviewSlugs: readonly string[] = [
  "aluminium-industry",
  "steel-factories",
  "thermal-power-plants",
  "cement-plants",
  "marine-ship-bunker-fuel",
  "chemical-industries",
] as const;

export const homePreviewIndustries: readonly Industry[] = homePreviewSlugs
  .map((slug) => allIndustries.find((ind) => ind.slug === slug))
  .filter((ind): ind is Industry => ind !== undefined);

if (allIndustries.length !== 14) {
  throw new Error(`Expected 14 industries, found ${allIndustries.length}`);
}
