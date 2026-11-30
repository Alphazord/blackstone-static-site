type Props = {
  number: string;
  label: string;
  text: string;
  className?: string;
};

/** Editorial statement block with the profile's signature gold left rule. */
export function StatementCard({ number, label, text, className = "" }: Props) {
  return (
    <article
      className={`relative rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white py-6 pr-6 pl-7 lg:py-8 lg:pr-8 lg:pl-9 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[4px] rounded-l-[var(--radius-card)] bg-[var(--color-gold)]"
      />
      <p className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.18em] text-[var(--color-gold-strong)] uppercase">
        <span aria-hidden="true" className="text-base font-bold">
          {number}
        </span>
        {label}
      </p>
      <p className="mt-4 text-lg leading-snug font-medium break-words lg:text-xl">
        {text}
      </p>
    </article>
  );
}
