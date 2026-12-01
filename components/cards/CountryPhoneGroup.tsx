import Link from "next/link";

type PhoneNumber = {
  display: string;
  tel: string;
};

type PhoneGroup = {
  country: string;
  countryCode: string;
  dialCode: string;
  flag: string;
  numbers: readonly PhoneNumber[];
};

type Variant = "stacked" | "inline";
type Tone = "light" | "dark";

type Props = {
  groups: readonly PhoneGroup[];
  variant?: Variant;
  tone?: Tone;
  className?: string;
};

const labelStyle = (tone: Tone) =>
  tone === "dark"
    ? "text-xs font-semibold tracking-[0.14em] text-[var(--color-gold-soft)] uppercase"
    : "text-xs font-semibold tracking-[0.14em] text-[var(--color-gold-strong)] uppercase";

const linkStyle = (tone: Tone) =>
  tone === "dark"
    ? "block min-h-[34px] py-1 text-sm text-[var(--color-muted-on-dark)] underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
    : "block min-h-[34px] py-1 text-sm font-medium text-[var(--color-gold-strong)] underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]";

/**
 * Country-grouped phone numbers. No flags, no nested cards — just clean
 * country labels with clickable tel links.
 *
 * - "stacked" (default): country label above, numbers below — for full-width
 *   sections on the contact / products pages.
 * - "inline": compact rows with country label and numbers side by side —
 *   for the site footer where space is tight.
 */
export function CountryPhoneGroup({
  groups,
  variant = "stacked",
  tone = "light",
  className = "",
}: Props) {
  const isInline = variant === "inline";

  if (isInline) {
    return (
      <ul className={["flex flex-col gap-3", className].filter(Boolean).join(" ")}>
        {groups.map((group) => (
          <li key={group.countryCode}>
            <p className={labelStyle(tone)}>{group.country}</p>
            <ul className="mt-1">
              {group.numbers.map((phone) => (
                <li key={phone.tel}>
                  <Link href={`tel:${phone.tel}`} className={linkStyle(tone)}>
                    {phone.display}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={["grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className].filter(Boolean).join(" ")}>
      {groups.map((group) => (
        <div key={group.countryCode}>
          <p className={labelStyle(tone)}>{group.country}</p>
          <ul className="mt-1">
            {group.numbers.map((phone) => (
              <li key={phone.tel}>
                <Link href={`tel:${phone.tel}`} className={linkStyle(tone)}>
                  {phone.display}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export type { PhoneGroup, PhoneNumber };
