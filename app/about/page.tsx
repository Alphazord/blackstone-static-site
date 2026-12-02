import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SectionCTA } from "@/components/sections/SectionCTA";
import { SupplyNetwork } from "@/components/sections/SupplyNetwork";
import { BusinessPrincipleCard } from "@/components/cards/BusinessPrincipleCard";
import { MissionCard, VisionCard } from "@/components/cards/VisionMissionCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, organizationEntity } from "@/lib/seo";
import { absoluteUrl, company } from "@/data/company";
import { businessPrinciples } from "@/data/principles";

export const metadata: Metadata = {
  title: { absolute: "About Black Stone Trading | Quality, Reliability & Trust" },
  description:
    "Learn about Black Stone Trading Company: our vision, mission and approach to dependable sourcing, professional service and lasting partnerships.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About Black Stone Trading | Quality, Reliability & Trust",
    description:
      "Learn about Black Stone Trading Company: our vision, mission and approach to dependable sourcing, professional service and lasting partnerships.",
    siteName: company.name,
    locale: "en_US",
    url: absoluteUrl("/about/"),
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

const aboutPageJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Black Stone Trading",
  url: absoluteUrl("/about/"),
  mainEntity: organizationEntity(),
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <PageHero
        eyebrow="About Black Stone Trading"
        title="Built on Quality, Reliability and Trust"
        description="A dependable partner for petrochemical products and industrial supply."
        image={{ src: "/images/hero/about-hero.webp", alt: "" }}
      />

      {/* Company overview */}
      <Section tone="white" labelledBy="about-who-title">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading id="about-who-title" title="Who We Are" />
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--color-muted)] lg:text-lg">
              {company.introduction}
            </p>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--color-muted)] lg:text-lg">
              Our focus is on {company.positioning.toLowerCase()} — dependable
              sourcing, professional service and long-term business
              relationships for buyers across local and international markets.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/about-hero.webp"
                alt=""
                aria-hidden="true"
                width={2400}
                height={1200}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[60%_50%]"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section tone="ivory" labelledBy="about-vision-title">
        <SectionHeading
          id="about-vision-title"
          eyebrow="Our Direction"
          title="Vision and Mission"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-8">
          <VisionCard />
          <MissionCard />
        </div>
      </Section>

      {/* Business approach */}
      <Section tone="white" labelledBy="about-approach-title">
        <SectionHeading
          id="about-approach-title"
          eyebrow="Our Approach"
          title="How We Work With Industrial Buyers"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {businessPrinciples.map((principle, index) => (
            <BusinessPrincipleCard
              key={principle.title}
              index={index}
              title={principle.title}
              description={principle.description}
            />
          ))}
        </div>
      </Section>

      {/* Regional sourcing presence */}
      <Section tone="ivory" labelledBy="about-supply-title">
        <SectionHeading
          id="about-supply-title"
          eyebrow="Regional Presence"
          title="Gulf-Region Sourcing Markets"
          description="Our sourcing draws on key markets across the Gulf region — Saudi Arabia, Oman, Kuwait and the United Arab Emirates. These are sourcing markets, not Black Stone Trading offices or facilities."
        />
        <SupplyNetwork className="mt-10" />
      </Section>

      <SectionCTA
        title="Explore Our Petrochemical Product Portfolio"
        description={company.availabilityNote}
        actions={[
          { label: "View Our Products", href: "/products/", variant: "primary" },
          { label: "Contact Us", href: "/contact/", variant: "outline-light" },
        ]}
      />
    </>
  );
}
