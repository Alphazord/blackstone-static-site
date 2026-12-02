import { absoluteUrl, company } from "@/data/company";

/**
 * Shared structured-data builders (JSON-LD) for SEO, AEO and GEO.
 * Every value is derived from the company profile data — nothing is
 * invented here. Entities returned by `...Entity()` helpers deliberately
 * omit `@context` so they can be embedded under `mainEntity`; wrap them
 * with `{"@context": "https://schema.org", ...}` when rendering top-level.
 */

type BreadcrumbItem = {
  /** Visible label, e.g. "Products". */
  name: string;
  /** Absolute site path with trailing slash, e.g. "/products/". */
  path: string;
};

/** Organization entity: identity, address and contact channels. */
export function organizationEntity(): Record<string, unknown> {
  return {
    "@type": "Organization",
    name: company.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/brand/black-stone-logo.png"),
    email: company.email,
    telephone: company.allPhones.map((phone) => phone.tel),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      postalCode: company.address.postalCode,
      addressCountry: company.address.countryCode,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: company.allPhones.map((phone) => phone.tel),
        email: company.email,
        contactType: "sales",
        availableLanguage: "en",
      },
    ],
  };
}

/** Top-level Organization document for the homepage. */
export function organizationJsonLd(): Record<string, unknown> {
  return { "@context": "https://schema.org", ...organizationEntity() };
}

/** Top-level WebSite document for the homepage. */
export function webSiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.shortName,
    url: absoluteUrl("/"),
    inLanguage: "en",
  };
}

/** Top-level BreadcrumbList document for inner pages. */
export function breadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Top-level FAQPage document built from the visible FAQ entries. */
export function faqJsonLd(
  entries: readonly { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}
