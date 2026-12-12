import type { NextConfig } from "next";
import { legacyRedirects } from "./config/legacy-redirects";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  /** Old HubSpot URLs → rebuild pages, so search rankings carry over. */
  async redirects() {
    return legacyRedirects;
  },
  partialPrefetching: true,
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
