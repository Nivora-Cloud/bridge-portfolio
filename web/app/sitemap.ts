import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Single-page landing → one entry. (Product sites have their own sitemaps.)
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
