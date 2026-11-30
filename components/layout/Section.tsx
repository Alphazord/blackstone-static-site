import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/PageContainer";

export type SectionTone = "white" | "ivory" | "dark";

type Props = {
  id?: string;
  tone?: SectionTone;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

const tones: Record<SectionTone, string> = {
  white: "bg-white text-[var(--color-ink)]",
  ivory: "bg-[var(--color-ivory)] text-[var(--color-ink)]",
  dark: "bg-[var(--color-ink)] text-white on-dark",
};

/** Standard vertical section rhythm with a consistent background tone. */
export function Section({
  id,
  tone = "white",
  labelledBy,
  className = "",
  children,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-16 sm:py-20 lg:py-28 ${tones[tone]} ${className}`}
    >
      <PageContainer>{children}</PageContainer>
    </section>
  );
}
