import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SectionCTA } from "@/components/sections/SectionCTA";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { SupplyNetwork } from "@/components/sections/SupplyNetwork";
import { ProductGallery } from "@/components/sections/ProductGallery";
import { ContactCard } from "@/components/cards/ContactCard";
import { Button } from "@/components/ui/Button";
import { absoluteUrl, company } from "@/data/company";
import { sulphurPhotos } from "@/data/products";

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

export default function ProductsPage() {
  return (
    <>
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
        <p className="mt-6 text-sm text-[var(--color-muted)]">
          Product images are illustrative artwork.
        </p>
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
            <Button href="/contact">Send an Enquiry</Button>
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
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:max-w-4xl">
          <ContactCard label="Phone">
            <ul className="flex flex-col gap-2">
              {company.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="font-medium text-[var(--color-gold-strong)] underline-offset-4 hover:underline"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </ContactCard>
          <ContactCard label="Email">
            <a
              href={`mailto:${company.email}`}
              className="break-all font-medium text-[var(--color-gold-strong)] underline-offset-4 hover:underline"
            >
              {company.email}
            </a>
          </ContactCard>
        </div>
      </Section>

      {/* Real product photographs */}
      {/* <Section tone="white" labelledBy="products-gallery-title"> */}
        {/* <ProductGallery
          headingId="products-gallery-title"
          heading="Sulphur Lumps — Photographs from Our Profile"
          images={sulphurPhotos}
          caption="Photographs supplied in the Black Stone Trading company profile. Availability and specifications are confirmed against individual requirements."
        /> */}
      {/* </Section> */}

      <SectionCTA
        title="Discuss Your Product Requirements"
        description={company.availabilityNote}
        actions={[{ label: "Send an Enquiry", href: "/contact", variant: "primary" }]}
      />
    </>
  );
}
