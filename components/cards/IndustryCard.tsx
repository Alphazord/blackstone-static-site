import Link from "next/link";
import { ArrowIcon } from "@/components/ui/JsonLd";
import type { Industry } from "@/data/industries";

type Props = {
  industry: Industry;
  /** Optional display override for curated lists (e.g. homepage preview). */
  number?: string;
};

/** Single sector tile with the profile's exact label and an enquiry action. */
export function IndustryCard({ industry, number }: Props) {
  return (
    <article className="flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white p-5 transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-gold)] hover:shadow-[var(--shadow-card)]">
      <span className="font-body text-xs font-semibold tracking-[0.18em] text-[var(--color-gold-strong)]">
        {number ?? industry.id}
      </span>
      <h3 className="mt-2 text-lg leading-snug font-semibold break-words lg:text-xl">
        {industry.name}
      </h3>
      <div className="flex-1" />
      <Link
        href={`/contact/?industry=${industry.slug}`}
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-gold-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-ink)] hover:underline"
      >
        Enquire
        <ArrowIcon />
      </Link>
    </article>
  );
}
