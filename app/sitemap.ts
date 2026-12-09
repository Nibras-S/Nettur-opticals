import type { MetadataRoute } from "next";
import { collections } from "@/data/site";
import { baseUrl, indexable } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  const paths = [
    "",
    "/about",
    "/collections",
    "/eye-care",
    "/technology",
    "/brands",
    "/blog",
    "/gallery",
    "/contact",
    "/privacy-policy",
    ...collections.map((c) => `/collections/${c.slug}`),
  ];
  return paths.map((p) => ({
    url: baseUrl + p,
    changeFrequency: p ? ("monthly" as const) : ("weekly" as const),
    priority: p ? 0.7 : 1,
  }));
}
