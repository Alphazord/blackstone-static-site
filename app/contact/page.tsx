import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ContactCard } from "@/components/cards/ContactCard";
import { EnquiryForm, FormSkeleton } from "@/components/form/EnquiryForm";
import { absoluteUrl, company } from "@/data/company";

export const metadata: Metadata = {
  title: { absolute: "Contact Black Stone Trading | Product & Supply Enquiries" },
  description:
    "Contact Black Stone Trading Company in Hyderabad by phone or email, or prepare an email enquiry about your product, quantity and delivery requirements.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact Black Stone Trading | Product & Supply Enquiries",
    description:
      "Contact Black Stone Trading Company in Hyderabad by phone or email, or prepare an email enquiry about your product, quantity and delivery requirements.",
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

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  company.address.full,
)}`;

export default function ContactPage() {
  return (
    <>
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
          description="Reach our team directly by phone or email, or send your requirements using the enquiry form."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <ContactCard label="Office Address">
            <span className="block">
              {company.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </ContactCard>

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
              Your enquiry is prepared as an email draft in your own email
              application. Nothing is stored by this website.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Suspense fallback={<FormSkeleton />}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </Section>

      {/* Office location */}
      <Section tone="white" labelledBy="contact-office-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="contact-office-title" title="Our Office" />
            <address className="mt-5 space-y-1 text-base not-italic leading-relaxed text-[var(--color-muted)] lg:text-lg">
              {company.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-6">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-[var(--radius-control)] border-[1.5px] border-[var(--color-ink)] px-6 text-[0.9375rem] font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-ink)] hover:text-white"
              >
                View on map
              </a>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                Opens Google Maps in a new tab.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
