export interface SupplyMarket {
  readonly code: string;
  readonly name: string;
}

/**
 * Gulf-region sourcing markets listed in the company profile.
 * These are sourcing markets only — never describe them as offices,
 * branches, facilities, warehouses or storage locations.
 */
export const supplyMarkets: readonly SupplyMarket[] = [
  { code: "KSA", name: "Saudi Arabia" },
  { code: "OM", name: "Oman" },
  { code: "KW", name: "Kuwait" },
  { code: "UAE", name: "United Arab Emirates" },
] as const;

export const supplyHeading =
  "Sourcing from key markets across the Gulf region";

export const supplyCaption =
  "Regional sourcing • Business-to-business supply • Local and international reach";

if (supplyMarkets.length !== 4) {
  throw new Error(`Expected 4 supply markets, found ${supplyMarkets.length}`);
}
