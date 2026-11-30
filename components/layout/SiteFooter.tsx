import Link from "next/link";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";
import { company } from "@/data/company";
import { navItems } from "@/data/navigation";

/** Dark site footer: brand, navigation and verified contact details. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-ink)] text-white on-dark">
      <PageContainer className="py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Image
              src="/images/brand/black-stone-logo-light.png"
              alt={company.name}
              width={1198}
              height={938}
              className="h-24 w-auto"
            />
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-[var(--color-muted-on-dark)]">
              A dependable partner for petrochemical products and industrial
              supply.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
              Pages
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <Link
                  href="/products"
                  className="inline-flex min-h-11 items-center text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                >
                  Products &amp; Supply
                </Link>
              </li>
              <li>
                <Link
                  href="/products#availability"
                  className="inline-flex min-h-11 items-center text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                >
                  Availability
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                >
                  Send an Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <address className="not-italic lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
              Contact
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted-on-dark)]">
              {company.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {company.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="inline-flex min-h-11 items-center text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex min-h-11 items-center break-all text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="mt-12 border-t border-[var(--color-line-dark)] pt-6">
          <p className="text-sm text-[var(--color-muted-on-dark)]">
            © {year} {company.name}. All rights reserved.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
