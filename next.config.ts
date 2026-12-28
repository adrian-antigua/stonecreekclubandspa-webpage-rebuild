import type { NextConfig } from "next";
import { legacyRedirects } from "./config/legacy-redirects";

const nextConfig: NextConfig = {
  cacheComponents: true,
  /** Event flyers come from Perch's image storage (see src/content/events.ts). */
  images: {
    remotePatterns: [{ protocol: "https", hostname: "pub-1570333202da46649ec0050aecdcb724.r2.dev", pathname: "/events/**" }],
  },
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
