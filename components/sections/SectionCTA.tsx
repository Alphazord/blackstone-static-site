import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export type SectionAction = {
  label: string;
  href: string;
  variant: "primary" | "outline-light" | "secondary";
};

type Props = {
  title: string;
  description?: string;
  actions: readonly SectionAction[];
};

/** Dark conversion band used at the end of pages. */
export function SectionCTA({ title, description, actions }: Props) {
  return (
    <section className="bg-[var(--color-ink)] py-16 text-white on-dark sm:py-20 lg:py-24">
      <PageContainer>
        <div className="max-w-3xl">
          <h2 className="text-3xl leading-[1.05] font-semibold sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-[3px] w-12 bg-[var(--color-gold-soft)]"
          />
          {description ? (
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--color-muted-on-dark)] lg:text-lg">
              {description}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {actions.map((action) => (
              <Button
                key={action.label}
                href={action.href}
                variant={action.variant}
                className="w-full sm:w-auto"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
