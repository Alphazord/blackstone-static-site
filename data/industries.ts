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
 * `id` numbers follow the profile's order (1 Pharmaceutical industry …
 * 14 Paper mills).
 */
export const industryGroups: readonly IndustryGroupData[] = [
 {
  slug: "chemical-process",
  title: "Chemical & Process Industries",
  image: "/images/industries/chemical-process.webp",
  imageAlt: "Illustrative artwork of process columns and pipe racks",
  industries: [
    i(1, "pharmaceutical-industry", "Pharmaceutical industry"),
    i(2, "chemical-industries", "Chemical industries"),
    i(3, "polymer-plants", "Polymer plants"),
    i(4, "fertilizer-units", "Fertilizer units"),
  ],
},
  {
    slug: "heavy-industry",
    title: "Heavy Industry & Manufacturing",
    image: "/images/industries/heavy-manufacturing.webp",
    imageAlt: "Illustrative artwork of heavy industrial manufacturing at dusk",
    industries: [
      i(5, "aluminium-industry", "Aluminium industry"),
      i(6, "steel-factories", "Steel factories"),
      i(7, "cement-plants", "Cement plants"),
      i(8, "glass-ceramic-industries", "Glass & ceramic industries"),
    ],
  },
  {
    slug: "energy-utilities",
    title: "Energy & Utilities",
    image: "/images/industries/energy-utilities.webp",
    imageAlt: "Illustrative artwork of a power plant, pylons and a tanker",
    industries: [
      i(9, "thermal-power-plants", "Thermal power plants"),
      i(10, "marine-ship-bunker-fuel", "Marine / ship bunker fuel"),
      i(11, "dual-fuel-industrial-systems", "Dual-fuel industrial systems"),
    ],
  },
  {
    slug: "other-applications",
    title: "Other Industrial Applications",
    image: "/images/industries/process-manufacturing.webp",
    imageAlt: "Illustrative artwork of factory roofs, silos and chimneys",
    industries: [
      i(12, "biscuit-factories", "Biscuit factories"),
      i(13, "textile-dyeing-finishing-steam-generation", "Textile dyeing, finishing & steam generation"),
      i(14, "paper-mills", "Paper mills"),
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
