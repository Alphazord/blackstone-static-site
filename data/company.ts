/**
 * Central source of truth for company information.
 * Values are taken verbatim from the Black Stone Trading company profile.
 * Nothing here may be expanded, inferred or invented.
 */

/**
 * Contact phone numbers grouped by country. Existing numbers are Indian
 * (+91); Oman (+968) and KSA / Saudi Arabia (+966) numbers are added for
 * the Gulf-region supply network.
 */
export const companyPhones = [
  {
    country: "India",
    countryCode: "IN",
    dialCode: "+91",
    flag: "🇮🇳",
    numbers: [
      { display: "+91 9000162505", tel: "+919000162505" },
      { display: "+91 9989255064", tel: "+919989255064" },
      { display: "+91 9290111430", tel: "+919290111430" },
    ],
  },
  {
    country: "Oman",
    countryCode: "OM",
    dialCode: "+968",
    flag: "🇴🇲",
    numbers: [{ display: "+968 7749 0073", tel: "+96877490073" }],
  },
  {
    country: "KSA (Saudi Arabia)",
    countryCode: "SA",
    dialCode: "+966",
    flag: "🇸🇦",
    numbers: [{ display: "+966 5612 68954", tel: "+966561268954" }],
  },
];

/** Flat list of every phone number, for JSON-LD and generic fallbacks. */
export const allCompanyPhones: { display: string; tel: string }[] =
  companyPhones.flatMap((group) => group.numbers);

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
  phones: companyPhones,
  allPhones: allCompanyPhones,
  /** WhatsApp enquiry line — tel format (no +, no spaces) for wa.me links. */
  whatsappNumber: "919000162505",
  whatsappDisplay: "+91 90001 62505",
  email: "info@blackstonetc.com",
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
