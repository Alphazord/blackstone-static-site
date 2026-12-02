import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";

export default function NotFound() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <PageContainer>
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[var(--color-gold-strong)] uppercase">
            404
          </p>
          <h1 className="text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Page not found
          </h1>
          <span
            aria-hidden="true"
            className="mt-5 block h-[3px] w-12 bg-[var(--color-gold)]"
          />
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--color-muted)] lg:text-lg">
            The page you are looking for does not exist. Use the links below to
            continue browsing Black Stone Trading Company.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-gold)] px-6 text-[0.9375rem] font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-gold-hover)]"
            >
              Back to Home
            </Link>
            <Link
              href="/contact/"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] border-[1.5px] border-[var(--color-ink)] px-6 text-[0.9375rem] font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-ink)] hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
