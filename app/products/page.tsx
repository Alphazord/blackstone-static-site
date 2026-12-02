import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SectionCTA } from "@/components/sections/SectionCTA";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { SupplyNetwork } from "@/components/sections/SupplyNetwork";
import { ContactCard } from "@/components/cards/ContactCard";
import { CountryPhoneGroup } from "@/components/cards/CountryPhoneGroup";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, company } from "@/data/company";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: {
    absolute: "Petrochemical Products & Industrial Supply | Black Stone Trading",
  },
  description:
    "Sulphur, Furnace Oil, Fuel Oil, MHO, MTO, 10 PPM, LDO and Aromatic Products. Availability and specifications are confirmed against your requirements.",
  alternates: { canonical: "/products/" },
  openGraph: {
    title: "Petrochemical Products & Industrial Supply | Black Stone Trading",
    description:
      "Sulphur, Furnace Oil, Fuel Oil, MHO, MTO, 10 PPM, LDO and Aromatic Products. Availability and specifications are confirmed against your requirements.",
    siteName: company.name,
    locale: "en_US",
    url: absoluteUrl("/products/"),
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

const productListJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Petrochemical products supplied by Black Stone Trading",
  numberOfItems: products.length,
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: product.name,
    },
  })),
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={productListJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
        ])}
      />
      <PageHero
        eyebrow="Products & Supply"
        title="Petrochemical Products for Industrial Requirements"
        description="Eight product categories, with availability and specifications confirmed against your individual requirements."
        image={{ src: "/images/hero/products-hero.webp", alt: "" }}
      />

      {/* Portfolio */}
      <Section tone="white" labelledBy="products-portfolio-title">
        <SectionHeading
          id="products-portfolio-title"
          eyebrow="Our Product Portfolio"
          title="Products We Supply"
          description={company.availabilityNote}
        />
        <ProductGrid className="mt-10" />
      </Section>

      {/* Enquiry panel */}
      <Section tone="ivory" labelledBy="products-enquiry-title">
        <div className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white p-6 sm:p-8 lg:p-10">
          <h2
            id="products-enquiry-title"
            className="text-2xl leading-tight font-semibold lg:text-3xl"
          >
            Not sure which product you need?
          </h2>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--color-muted)] lg:text-lg">
            Tell us your requirement and we will respond to your enquiry.
          </p>
          <div className="mt-6">
            <Button href="/contact/">Send an Enquiry</Button>
          </div>
        </div>
      </Section>

      {/* Supply network */}
      <Section id="supply-network" tone="white" labelledBy="products-supply-title">
        <SectionHeading
          id="products-supply-title"
          eyebrow="Supply Network"
          title="Our Supply Sources"
          description={company.supplyHeading}
        />
        <SupplyNetwork className="mt-10" />
      </Section>

      {/* Availability */}
      <Section id="availability" tone="ivory" labelledBy="products-availability-title">
        <SectionHeading
          id="products-availability-title"
          title="Availability and Specifications"
          description="Product availability and specifications can be confirmed against individual requirements. Contact our team to discuss your product, quantity and delivery requirements."
        />
        <div className="mt-10 max-w-2xl">
          <ContactCard label="Email">
            <a
              href={`mailto:${company.email}`}
              className="break-all font-medium text-[var(--color-gold-strong)] underline-offset-4 hover:underline"
            >
              {company.email}
            </a>
          </ContactCard>
        </div>
        <div className="mt-8">
          <CountryPhoneGroup groups={company.phones} />
        </div>
      </Section>

      <SectionCTA
        title="Discuss Your Product Requirements"
        description={company.availabilityNote}
        actions={[{ label: "Send an Enquiry", href: "/contact/", variant: "primary" }]}
      />
    </>
  );
}
