import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/PageContainer";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  image?: { src: string; alt: string };
  compact?: boolean;
  children?: ReactNode;
};

/**
 * Shared inner-page hero. Renders a dark band with an optional decorative
 * background image; the Contact page uses the image-less compact variant.
 */
export function PageHero({ eyebrow, title, description, image, compact = false, children }: Props) {
  const vertical = compact
    ? "py-14 sm:py-16 lg:py-20"
    : "py-20 sm:py-24 lg:py-32";

  return (
    <header
      className={`relative isolate overflow-hidden bg-[var(--color-ink)] text-white on-dark ${vertical}`}
    >
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            width={2400}
            height={1200}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_50%] max-md:object-[50%_55%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/25 max-md:bg-gradient-to-t max-md:from-black/85 max-md:via-black/55 max-md:to-black/30"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-gold)]"
        />
      )}

      <PageContainer>
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
            {eyebrow}
          </p>
          <h1 className="text-4xl leading-[0.98] font-semibold sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <span
            aria-hidden="true"
            className="mt-5 block h-[3px] w-12 bg-[var(--color-gold-soft)]"
          />
          {description ? (
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--color-muted-on-dark)] lg:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </PageContainer>
    </header>
  );
}
