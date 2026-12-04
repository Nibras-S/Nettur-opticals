import type { MetadataRoute } from "next";
import { baseUrl, indexable } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: indexable
      ? { userAgent: "*", allow: "/", disallow: "/api/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: indexable ? `${baseUrl}/sitemap.xml` : undefined,
  };
}
