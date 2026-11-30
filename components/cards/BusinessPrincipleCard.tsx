type Props = {
  title: string;
  description: string;
  index: number;
};

/** One of the three stated business principles. */
export function BusinessPrincipleCard({ title, description, index }: Props) {
  return (
    <article className="flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white p-6 transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-gold)] hover:shadow-[var(--shadow-card)]">
      <span
        aria-hidden="true"
        className="font-body text-sm font-bold tracking-[0.18em] text-[var(--color-gold-strong)]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-3 text-xl leading-tight font-semibold lg:text-2xl">
        {title}
      </h3>
      <span
        aria-hidden="true"
        className="mt-4 block h-[3px] w-10 bg-[var(--color-gold)]"
      />
      <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
        {description}
      </p>
    </article>
  );
}
