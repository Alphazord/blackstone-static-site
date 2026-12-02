import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";

// Required for `output: "export"`: the metadata route must be explicitly static.
export const dynamic = "force-static";

const base = siteUrl.replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Explicitly welcome AI and answer engines so crawlers used by
      // ChatGPT, Claude, Perplexity and Google's AI features can read the
      // site. The catch-all rule below already allows them; stating them
      // makes the intent machine-readable (GEO).
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-Web", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "CCBot", allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
