import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";

// Required for `output: "export"`: the metadata route must be explicitly static.
export const dynamic = "force-static";

const base = siteUrl.replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "about/", "products/", "industries/", "contact/"];

  return routes.map((route) => ({
    url: `${base}/${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
