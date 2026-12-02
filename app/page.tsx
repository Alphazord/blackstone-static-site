import type { Metadata } from "next";
import { Hero } from "@/components/layout/Hero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SectionCTA } from "@/components/sections/SectionCTA";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { SupplyNetwork } from "@/components/sections/SupplyNetwork";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { BusinessPrincipleCard } from "@/components/cards/BusinessPrincipleCard";
import { MissionCard, VisionCard } from "@/components/cards/VisionMissionCard";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl, company } from "@/data/company";
import { homePreviewIndustries } from "@/data/industries";
import { businessPrinciples } from "@/data/principles";

export const metadata: Metadata = {
  title: `${company.name} | Petrochemicals & Industrial Supply`,
  description:
    "Black Stone Trading Company is a dependable partner for petrochemical products and industrial supply, focused on dependable sourcing and long-term relationships.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${company.name} | Petrochemicals & Industrial Supply`,
    description:
      "Black Stone Trading Company is a dependable partner for petrochemical products and industrial supply, focused on dependable sourcing and long-term relationships.",
    url: absoluteUrl("/"),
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

const organizationJsonLd = {
  "@context": "https://schema.org",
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
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />

      <Hero />

      {/* 01 — Company introduction */}
      <Section tone="white" labelledBy="home-intro-title">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              id="home-intro-title"
              title="A Dependable Partner in Industrial Supply"
            />
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--color-muted)] lg:text-lg">
              {company.introduction}
            </p>
            <Button href="/about/" variant="link" className="mt-6">
              Learn more about us
            </Button>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <VisionCard />
            <MissionCard />
          </div>
        </div>
      </Section>

      {/* 02 — Featured products */}
      <Section tone="ivory" labelledBy="home-products-title">
        <SectionHeading
          id="home-products-title"
          eyebrow="Our Portfolio"
          title="Products We Supply"
          description={company.availabilityNote}
        />
        <ProductGrid className="mt-10" />
        <div className="mt-8">
          <Button href="/products/" variant="secondary">
            View Product Details
          </Button>
        </div>
      </Section>

      {/* 03 — Supply network */}
      <Section tone="white" labelledBy="home-supply-title">
        <SectionHeading
          id="home-supply-title"
          eyebrow="Supply Network"
          title="Our Supply Sources"
          description="Key Gulf-region sourcing markets"
        />
        <SupplyNetwork showBackground className="mt-10" />
        <div className="mt-8">
          <Button href="/products/#supply-network" variant="link">
            See supply details
          </Button>
        </div>
      </Section>

      {/* 04 — Industries preview */}
      <Section tone="ivory" labelledBy="home-industries-title">
        <SectionHeading
          id="home-industries-title"
          eyebrow="Who We Serve"
          title="Industries We Serve"
          description={company.industriesNote}
        />
        <IndustryGrid
          industries={homePreviewIndustries}
          renumber
          className="mt-10"
        />
        <div className="mt-8">
          <Button href="/industries/" variant="secondary">
            View All Industries
          </Button>
        </div>
      </Section>

      {/* 05 — Business principles */}
      <Section tone="white" labelledBy="home-principles-title">
        <SectionHeading
          id="home-principles-title"
          eyebrow="Why Black Stone Trading"
          title="How We Work"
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

      {/* 06 — Closing CTA */}
      <SectionCTA
        title="Looking for a Reliable Petrochemical Supply Partner?"
        description="Tell us your product, quantity and delivery requirements."
        actions={[{ label: "Send an Enquiry", href: "/contact/", variant: "primary" }]}
      />
    </>
  );
}
