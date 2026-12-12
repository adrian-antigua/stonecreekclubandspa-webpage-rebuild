import type { MetadataRoute } from "next";
import { siteUrl, sitemapPages } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPages.map(({ path, priority }) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
