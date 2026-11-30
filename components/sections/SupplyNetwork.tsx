import { SupplyCountryCard } from "@/components/cards/SupplyCountryCard";
import {
  supplyCaption,
  supplyMarkets,
} from "@/data/supply-markets";

type Props = {
  caption?: boolean;
  showBackground?: boolean;
  className?: string;
};

/**
 * The four Gulf sourcing markets. Always presented as sourcing markets —
 * never as offices, branches or facilities.
 */
export function SupplyNetwork({
  caption = true,
  showBackground = false,
  className = "",
}: Props) {
  return (
    <div className={`relative ${className}`}>
      {showBackground ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/supply-network/gulf-supply-network.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-0 hidden h-[420px] w-[min(560px,55%)] object-contain opacity-15 lg:block"
        />
      ) : null}

      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {supplyMarkets.map((market) => (
          <SupplyCountryCard key={market.code} market={market} />
        ))}
      </div>

      {caption ? (
        <p className="mt-6 text-sm font-medium tracking-[0.06em] text-[var(--color-muted)] uppercase">
          {supplyCaption}
        </p>
      ) : null}
    </div>
  );
}
