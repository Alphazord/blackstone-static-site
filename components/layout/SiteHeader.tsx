import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { headerCta } from "@/data/navigation";
import { company } from "@/data/company";

/**
 * Solid (never transparent) sticky header so the original gold-on-transparent
 * logo stays legible. The enquiry CTA sits inline on desktop and inside the
 * drawer on mobile.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[84px] lg:px-12 3xl:max-w-[1360px]">
        <Link
          href="/"
          aria-label={`${company.name} — Home`}
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/brand/black-stone-logo.png"
            alt={company.name}
            width={1198}
            height={938}
            priority
            className="h-14 w-auto lg:h-[72px]"
          />
        </Link>

        <div className="flex items-center gap-2 lg:gap-4">
          <DesktopNavigation />
          <Button
            href={headerCta.href}
            variant="primary"
            size="sm"
            className="hidden lg:inline-flex"
          >
            {headerCta.label}
          </Button>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
