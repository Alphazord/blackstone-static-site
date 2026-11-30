import type { SupplyMarket } from "@/data/supply-markets";

type Props = {
  market: SupplyMarket;
};

/** One sourcing market: country code badge plus country name. */
export function SupplyCountryCard({ market }: Props) {
  return (
    <article className="flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white p-5 transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-gold)] hover:shadow-[var(--shadow-card)] lg:p-6">
      <span
        className="inline-flex items-center justify-center self-start rounded-[var(--radius-control)] border border-[var(--color-gold)] px-2.5 py-1 font-body text-xs font-bold tracking-[0.14em] text-[var(--color-gold-strong)]"
      >
        {market.code}
      </span>
      <h3 className="mt-4 text-xl leading-snug font-semibold break-words lg:text-2xl">
        {market.name}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
        Sourcing market
      </p>
    </article>
  );
}
