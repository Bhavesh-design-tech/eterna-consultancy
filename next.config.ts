import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: Hostinger's Git deploy copies files only (no Node.js runtime)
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
