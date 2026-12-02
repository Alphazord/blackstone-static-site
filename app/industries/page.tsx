import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SectionCTA } from "@/components/sections/SectionCTA";
import { IndustryGroup } from "@/components/sections/IndustryGroup";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, company } from "@/data/company";
import { allIndustries, industryGroups } from "@/data/industries";

export const metadata: Metadata = {
  title: { absolute: "Industries Served | Black Stone Trading Company" },
  description:
    "Explore the 14 industrial sectors Black Stone Trading Company lists, from aluminium and steel to power, marine, chemical and fertilizer applications.",
  alternates: { canonical: "/industries/" },
  openGraph: {
    title: "Industries Served | Black Stone Trading Company",
    description:
      "Explore the 14 industrial sectors Black Stone Trading Company lists, from aluminium and steel to power, marine, chemical and fertilizer applications.",
    siteName: company.name,
    locale: "en_US",
    url: absoluteUrl("/industries/"),
    images: [
      {
        url: "/images/social/open-graph.png",
        width: 1200,
        height: 630,
        alt: company.name,
      },
    ],
  },
};

const industryListJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industrial sectors served by Black Stone Trading",
  numberOfItems: allIndustries.length,
  itemListElement: allIndustries.map((industry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "DefinedTerm",
      name: industry.name,
    },
  })),
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={industryListJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries/" },
        ])}
      />
      <PageHero
        eyebrow="Industries Served"
        title="Supporting Diverse Industrial Applications"
        description={company.industriesNote}
        image={{ src: "/images/hero/industries-hero.webp", alt: "" }}
      />

      {/* Grouped sectors */}
      <Section tone="white" labelledBy="industries-groups-title">
        <SectionHeading
          id="industries-groups-title"
          eyebrow="Who We Serve"
          title="Industries We Serve"
          description={company.industriesNote}
        />
        <div className="mt-12 flex flex-col gap-14 lg:gap-20">
          {industryGroups.map((group, index) => (
            <IndustryGroup key={group.slug} group={group} index={index} />
          ))}
        </div>
      </Section>

      {/* Industrial supply focus */}
      <Section tone="ivory" labelledBy="industries-focus-title">
        <div className="max-w-3xl">
          <SectionHeading
            id="industries-focus-title"
            eyebrow="Industrial Supply Focus"
            title="Tell Us What Your Industry Requires"
          />
          <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)] lg:text-lg">
            Black Stone Trading focuses on dependable sourcing, professional
            service and long-term business relationships. If your industry or
            application is listed here — or is not — tell us your requirement
            and we will discuss it with you.
          </p>
        </div>
      </Section>

      <SectionCTA
        title="Tell Us About Your Industrial Supply Requirements"
        description={company.industriesNote}
        actions={[{ label: "Contact Our Team", href: "/contact/", variant: "primary" }]}
      />
    </>
  );
}
