import type { NextConfig } from "next";

// Note: `cacheComponents` / `partialPrefetching` are intentionally NOT enabled.
// They reject the `export const dynamic = "force-static"` segment config that
// `output: "export"` requires on the sitemap/robots metadata routes.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
