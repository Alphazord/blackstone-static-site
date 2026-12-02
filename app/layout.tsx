import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource-variable/inter";
import "./globals.css";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { company, siteUrl } from "@/data/company";

const siteTitle = `${company.name} | Petrochemicals & Industrial Supply`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${company.shortName}`,
  },
  description:
    "Black Stone Trading Company is a dependable partner for petrochemical products and industrial supply, focused on dependable sourcing and lasting partnerships.",
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_US",
    title: siteTitle,
    description:
      "Black Stone Trading Company is a dependable partner for petrochemical products and industrial supply, focused on dependable sourcing and lasting partnerships.",
    images: [
      {
        url: "/images/social/open-graph.png",
        width: 1200,
        height: 630,
        alt: company.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description:
      "Black Stone Trading Company is a dependable partner for petrochemical products and industrial supply.",
    images: ["/images/social/open-graph.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
