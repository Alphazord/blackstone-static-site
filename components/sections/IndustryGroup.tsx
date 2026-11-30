import Image from "next/image";
import { IndustryCard } from "@/components/cards/IndustryCard";
import type { IndustryGroupData } from "@/data/industries";

type Props = {
  group: IndustryGroupData;
  index: number;
};

/**
 * One presentation group of sectors: illustration beside a card grid.
 * Alternates image side on wide screens. The grouping is purely visual —
 * every sector keeps the profile's exact wording.
 */
export function IndustryGroup({ group, index }: Props) {
  const flip = index % 2 === 1;

  return (
    <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
      <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
          <Image
            src={group.image}
            alt={group.imageAlt}
            fill
            sizes="(min-width:1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
        <h3 className="text-2xl leading-tight font-semibold lg:text-3xl">
          {group.title}
        </h3>
        <span
          aria-hidden="true"
          className="mt-3 block h-[3px] w-12 bg-[var(--color-gold)]"
        />
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {group.industries.map((industry) => (
            <IndustryCard key={industry.slug} industry={industry} />
          ))}
        </div>
      </div>
    </div>
  );
}
