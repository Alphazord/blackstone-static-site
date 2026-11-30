import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline-light"
  | "outline-dark"
  | "link";

type CommonProps = {
  variant?: ButtonVariant;
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
};

type LinkLikeProps = CommonProps & {
  href: string;
} & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className" | "children"
  >;

type NativeButtonProps = CommonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkLikeProps | NativeButtonProps;

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] " +
  "font-body font-semibold leading-tight transition-colors duration-150";

const sizes: Record<NonNullable<CommonProps["size"]>, string> = {
  sm: "min-h-11 px-5 py-2.5 text-sm",
  md: "min-h-12 px-6 py-3 text-[0.9375rem]",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-gold)] text-[var(--color-ink)] hover:bg-[var(--color-gold-hover)]",
  secondary: "bg-[var(--color-ink)] text-white hover:bg-[var(--color-charcoal)]",
  "outline-light": "border-[1.5px] border-white text-white hover:bg-white/10",
  "outline-dark":
    "border-[1.5px] border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white",
  link: "text-[var(--color-gold-strong)] underline underline-offset-4 decoration-[var(--color-gold)] hover:text-[var(--color-ink)] min-h-0 px-0 py-0",
};

/** Removes the component-only props before spreading onto the DOM node. */
function passthrough(
  props: Record<string, unknown>,
): Record<string, unknown> {
  const out = { ...props };
  delete out.variant;
  delete out.size;
  delete out.className;
  delete out.children;
  delete out.href;
  return out;
}

/**
 * Universal action element: renders `next/link` for internal routes, a plain
 * anchor for external / mailto / tel targets, and a `<button>` when no href.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const cls = [base, sizes[size], variants[variant], className]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href !== undefined) {
    const { href } = props as LinkLikeProps;
    const rest = passthrough(props as unknown as Record<string, unknown>);
    const isExternal = /^(https?:|mailto:|tel:|#)/.test(href);

    if (isExternal) {
      const linkRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          href={href}
          className={cls}
          {...linkRest}
          rel={linkRest.target === "_blank" ? (linkRest.rel ?? "noopener noreferrer") : linkRest.rel}
        >
          {children}
        </a>
      );
    }
    const nextRest = rest as { href?: string } & Record<string, unknown>;
    delete nextRest.href;
    return (
      <Link href={href} className={cls} {...nextRest}>
        {children}
      </Link>
    );
  }

  const rest = passthrough(props as unknown as Record<string, unknown>);
  return (
    <button type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
