import type { ReactNode } from "react";

type Props = {
  label: string;
  children: ReactNode;
  className?: string;
};

/** Labelled contact detail block with the profile's gold left rule. */
export function ContactCard({ label, children, className = "" }: Props) {
  return (
    <div
      className={`relative rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white py-6 pr-6 pl-7 lg:py-7 lg:pl-8 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[4px] rounded-l-[var(--radius-card)] bg-[var(--color-gold)]"
      />
      <p className="text-xs font-semibold tracking-[0.18em] text-[var(--color-gold-strong)] uppercase">
        {label}
      </p>
      <div className="mt-3 text-base leading-relaxed text-[var(--color-ink)]">
        {children}
      </div>
    </div>
  );
}
