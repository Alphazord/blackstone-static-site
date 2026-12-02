import { IndustryCard } from "@/components/cards/IndustryCard";
import type { Industry } from "@/data/industries";

type Props = {
  industries: readonly Industry[];
  /**
   * When true, tiles are numbered 01…n in display order instead of showing
   * their company-profile id. Used by the curated homepage preview so the
   * numbers always read in sequence.
   */
  renumber?: boolean;
  className?: string;
};

/** Simple responsive grid of industry cards (1 → 2 → 3 columns). */
export function IndustryGrid({
  industries,
  renumber = false,
  className = "",
}: Props) {
  return (
    <div
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 ${className}`}
    >
      {industries.map((industry, index) => (
        <IndustryCard
          key={industry.slug}
          industry={industry}
          number={
            renumber ? String(index + 1).padStart(2, "0") : undefined
          }
        />
      ))}
    </div>
  );
}
