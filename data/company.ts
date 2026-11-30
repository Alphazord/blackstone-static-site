/**
 * Central source of truth for company information.
 * Values are taken verbatim from the Black Stone Trading company profile.
 * Nothing here may be expanded, inferred or invented.
 */
export const company = {
  name: "Black Stone Trading Company",
  shortName: "Black Stone Trading",
  positioning: "Petrochemicals • Industrial Supply",
  tagline: "Quality Oils. Reliable Supply. Lasting Partnerships.",
  introduction:
    "A dependable partner for petrochemical products and industrial supply. We focus on dependable sourcing, professional service and long-term business relationships across local and international markets.",
  vision: "To lead the chemical industry through quality, innovation, and trust.",
  mission:
    "To be a reliable partner in the field of petrochemical products, serving local and international markets—built on dependable supply, long-term relationships and professional service.",
  availabilityNote:
    "Product availability and specifications can be confirmed against individual requirements.",
  supplyHeading: "Sourcing from key markets across the Gulf region",
  supplyCaption:
    "Regional sourcing • Business-to-business supply • Local and international reach",
  industriesNote: "Supporting a broad range of industrial and energy applications.",
  address: {
    lines: ["13-6-437/5/H/A, Khader Bagh, Mehdipatnam", "Hyderabad – 500008, India"],
    full: "13-6-437/5/H/A, Khader Bagh, Mehdipatnam, Hyderabad – 500008, India",
    street: "13-6-437/5/H/A, Khader Bagh, Mehdipatnam",
    locality: "Hyderabad",
    postalCode: "500008",
    countryCode: "IN",
  },
  phones: [
    { display: "+91 9000162505", tel: "+919000162505" },
    { display: "+91 9989255064", tel: "+919989255064" },
    { display: "+91 9290111430", tel: "+919290111430" },
  ] as const,
  email: "blackstone.tc10@gmail.com",
  /**
   * From the company profile. NOT displayed in the UI until the client
   * confirms accuracy and approval (see implementation guide §25).
   */
  gstin: "36ABHFB3172A1ZW",
  displayGstin: false,
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Absolute URL helper for metadata, sitemap and JSON-LD. */
export function absoluteUrl(path: string = "/"): string {
  const base = siteUrl.replace(/\/+$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
