type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
};

/**
 * The single heading pattern used across sections: eyebrow, condensed
 * heading, optional gold rule and supporting description.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  as: Tag = "h2",
  className = "",
}: Props) {
  const isDark = tone === "dark";
  const centered = align === "center";

  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? "text-[var(--color-gold-soft)]" : "text-[var(--color-gold-strong)]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <Tag
        id={id}
        className={`text-3xl font-semibold leading-[1.05] sm:text-4xl lg:text-5xl ${
          isDark ? "text-white" : "text-[var(--color-ink)]"
        }`}
      >
        {title}
      </Tag>
      {!centered ? (
        <span
          aria-hidden="true"
          className={`mt-4 block h-[3px] w-12 ${isDark ? "bg-[var(--color-gold-soft)]" : "bg-[var(--color-gold)]"}`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`mx-auto mt-4 block h-[3px] w-12 ${isDark ? "bg-[var(--color-gold-soft)]" : "bg-[var(--color-gold)]"}`}
        />
      )}
      {description ? (
        <p
          className={`mt-5 max-w-[65ch] text-base leading-relaxed lg:text-lg ${
            centered ? "mx-auto" : ""
          } ${isDark ? "text-[var(--color-muted-on-dark)]" : "text-[var(--color-muted)]"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
