import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { company } from "@/data/company";

/**
 * Homepage hero: decorative responsive artwork, dark overlay, primary and
 * secondary conversion paths. Deliberately free of counters, metrics or
 * badges — the profile supports no such claims.
 */
export function Hero() {
  return (
    <header className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-[var(--color-ink)] text-white on-dark lg:min-h-[640px]">
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero/home-hero-mobile.webp"
        />
        <img
          src="/images/hero/home-hero.webp"
          alt=""
          width={2400}
          height={1200}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_50%] max-md:object-[50%_100%]"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/15 max-md:bg-gradient-to-t max-md:from-black/85 max-md:via-black/55 max-md:to-black/25"
      />

      <PageContainer className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)] sm:text-[0.8125rem]">
            {company.positioning}
          </p>
          <h1 className="text-4xl leading-[0.96] font-semibold tracking-[0.01em] sm:text-5xl lg:text-7xl">
            Reliable Petrochemical Supply for Industrial Operations
          </h1>
          <span
            aria-hidden="true"
            className="mt-6 block h-[3px] w-14 bg-[var(--color-gold)]"
          />
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[var(--color-muted-on-dark)] lg:text-lg">
            Black Stone Trading Company focuses on dependable sourcing,
            professional service and long-term business relationships across
            local and international markets.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button href="/products/" variant="primary" className="w-full sm:w-auto">
              Explore Our Products
            </Button>
            <Button href="/contact/" variant="outline-light" className="w-full sm:w-auto">
              Discuss Your Requirements
            </Button>
          </div>

          <p className="mt-10 text-[0.8125rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
            {company.tagline}
          </p>
        </div>
      </PageContainer>
    </header>
  );
}
