import type { NextConfig } from "next";

// Static export for GitHub Pages. The repo is SarkarShubhdeep.github.io,
// so the site is served from the domain root and needs no basePath.
// cacheComponents and partialPrefetching are left off: static export doesn't support them.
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
