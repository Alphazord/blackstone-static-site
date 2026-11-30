import type { ReactNode } from "react";

type Props = {
  data: Record<string, unknown>;
};

/**
 * Renders structured data as an inline JSON-LD script.
 * `<` is escaped so the serialized payload can never break out of the tag.
 */
export function JsonLd({ data }: Props) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

/** Small inline arrow used by link-style actions. */
export function ArrowIcon({ className = "" }: { className?: string }): ReactNode {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 20 20"
      fill="none"
      className={`h-4 w-4 ${className}`}
    >
      <path
        d="M4 10h11M11 5.5 15.5 10 11 14.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
