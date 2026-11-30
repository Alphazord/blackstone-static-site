import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";

// Required for `output: "export"`: the metadata route must be explicitly static.
export const dynamic = "force-static";

const base = siteUrl.replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
