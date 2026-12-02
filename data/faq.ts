/**
 * Frequently asked questions shown on the Contact page.
 * Wording is limited to what the company profile and the site's own
 * content already state — no promises, metrics or claims are invented.
 * The FAQPage JSON-LD is generated from this same array so the schema
 * always matches the visible text exactly.
 */
export interface Faq {
  readonly question: string;
  readonly answer: string;
}

export const faqs: readonly Faq[] = [
  {
    question: "What petrochemical products does Black Stone Trading supply?",
    answer:
      "We supply eight product categories: Furnace Oil, MTO, MHO, Sulphur, Fuel Oil, 10 PPM, LDO and Aromatic Products. Availability and specifications are confirmed against your individual requirements.",
  },
  {
    question: "Which industries do you serve?",
    answer:
      "We serve fourteen industrial sectors, from pharmaceutical, chemical, polymer and fertilizer units to aluminium, steel, cement, glass and ceramic plants, thermal power, marine and ship bunker fuel, textile, paper and biscuit manufacturing.",
  },
  {
    question: "Where does Black Stone Trading source from?",
    answer:
      "Our sourcing draws on key Gulf-region markets — Saudi Arabia, Oman, Kuwait and the United Arab Emirates. These are sourcing markets, not Black Stone Trading offices or facilities.",
  },
  {
    question: "How do I send an enquiry?",
    answer:
      "Complete the enquiry form with your product, quantity and delivery requirements. It opens in WhatsApp with your message ready to review and send to our team, and you can also email info@blackstonetc.com or call us directly.",
  },
  {
    question: "Where is Black Stone Trading located?",
    answer:
      "Our office is at 13-6-437/5/H/A, Khader Bagh, Mehdipatnam, Hyderabad – 500008, India.",
  },
  {
    question: "Do you supply to international markets?",
    answer:
      "Yes. We focus on dependable sourcing and long-term business relationships for buyers across local and international markets.",
  },
] as const;

if (faqs.length < 3) {
  throw new Error(`Expected at least 3 FAQ entries, found ${faqs.length}`);
}
