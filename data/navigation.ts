export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const navItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Products", href: "/products/" },
  { label: "Industries", href: "/industries/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const headerCta = { label: "Send an Enquiry", href: "/contact/" } as const;
