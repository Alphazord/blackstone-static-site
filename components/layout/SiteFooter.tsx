import Link from "next/link";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { CountryPhoneGroup } from "@/components/cards/CountryPhoneGroup";
import { company } from "@/data/company";
import { navItems } from "@/data/navigation";

const exploreLinks = [
  { label: "Products & Supply", href: "/products/" },
  { label: "Availability", href: "/products/#availability" },
  { label: "Send an Enquiry", href: "/contact/" },
] as const;

/** Dark site footer: brand, navigation, contact details and developer credit. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[var(--color-ink)] text-white on-dark">
      {/* Decorative gold accent line at top */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--color-gold) 15%, var(--color-gold-soft) 50%, var(--color-gold) 85%, transparent 100%)",
        }}
      />

      {/* Subtle radial glow for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-[0.06]"
        style={{
          background:
            "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)",
        }}
      />

      <PageContainer className="relative py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand + CTA */}
          <div className="lg:col-span-4">
            <Image
              src="/images/brand/black-stone-logo-light.png"
              alt={company.name}
              width={1198}
              height={938}
              className="h-16 w-auto lg:h-20"
            />
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-[var(--color-muted-on-dark)]">
              {company.tagline}
            </p>
            <Link
              href="/contact/"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-gold)] px-6 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-gold-hover)]"
            >
              Send an Enquiry
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
              Pages
            </h2>
            <ul className="mt-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col gap-1">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="not-italic lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
              Contact
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted-on-dark)]">
              {company.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <CountryPhoneGroup
              groups={company.phones}
              variant="inline"
              tone="dark"
              className="mt-5"
            />
            <p className="mt-4">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex min-h-9 items-center break-all text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
              >
                {company.email}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-[var(--color-line-dark)] pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--color-muted-on-dark)]">
              © {year} {company.name}. All rights reserved.
            </p>
            <p className="text-sm text-[var(--color-muted-on-dark)]">
              Developed by{" "}
              <a
                href="https://alphazord.space"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--color-gold-soft)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
              >
                Alphazord
              </a>
            </p>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
