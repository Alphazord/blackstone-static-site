import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ContactCard } from "@/components/cards/ContactCard";
import { CountryPhoneGroup } from "@/components/cards/CountryPhoneGroup";
import { EnquiryForm, FormSkeleton } from "@/components/form/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, organizationEntity } from "@/lib/seo";
import { faqs } from "@/data/faq";
import { absoluteUrl, company } from "@/data/company";

export const metadata: Metadata = {
  title: { absolute: "Contact Black Stone Trading | Product & Supply Enquiries" },
  description:
    "Contact Black Stone Trading Company in Hyderabad by phone, WhatsApp or email, and send your product, quantity and delivery requirements directly.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact Black Stone Trading | Product & Supply Enquiries",
    description:
      "Contact Black Stone Trading Company in Hyderabad by phone, WhatsApp or email, and send your product, quantity and delivery requirements directly.",
    siteName: company.name,
    locale: "en_US",
    url: absoluteUrl("/contact/"),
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

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Black Stone Trading",
          url: absoluteUrl("/contact/"),
          mainEntity: organizationEntity(),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        eyebrow="Contact Us"
        title="Let's Discuss Your Supply Requirements"
        description="Contact Black Stone Trading for product enquiries, specifications and business discussions."
        compact
      />

      {/* Contact details */}
      <Section tone="white" labelledBy="contact-details-title">
        <SectionHeading
          id="contact-details-title"
          title="Our Contact Details"
          description="Reach our team directly by phone, WhatsApp or email, or send your requirements using the enquiry form."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-8">
          <ContactCard label="Office Address">
            <span className="block">
              {company.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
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

        <div className="mt-8">
          <CountryPhoneGroup groups={company.phones} />
        </div>
      </Section>

      {/* Enquiry form */}
      <Section tone="ivory" labelledBy="contact-form-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              id="contact-form-title"
              eyebrow="Business Enquiry"
              title="Send Us Your Requirements"
              description="Share your product, quantity and delivery details and we will respond to your enquiry."
            />
            <p className="mt-6 rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white p-5 text-sm leading-relaxed text-[var(--color-muted)]">
              We&apos;d love to hear from you. Share your product, quantity and delivery
              requirements below. When you submit the form, your enquiry opens
              in WhatsApp so you can review it and send it straight to our
              team.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Suspense fallback={<FormSkeleton />}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </Section>

      {/* Frequently asked questions — mirrors the FAQPage JSON-LD exactly */}
      <Section tone="white" labelledBy="contact-faq-title">
        <SectionHeading
          id="contact-faq-title"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers about our products, sourcing and how to reach us."
        />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:gap-10">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-lg leading-snug font-semibold lg:text-xl">
                {faq.question}
              </h3>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--color-muted)]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
