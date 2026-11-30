import { IndustryCard } from "@/components/cards/IndustryCard";
import type { Industry } from "@/data/industries";

type Props = {
  industries: readonly Industry[];
  className?: string;
};

/** Simple responsive grid of industry cards (1 → 2 → 3 columns). */
export function IndustryGrid({ industries, className = "" }: Props) {
  return (
    <div
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 ${className}`}
    >
      {industries.map((industry) => (
        <IndustryCard key={industry.slug} industry={industry} />
      ))}
    </div>
  );
}
