import type { Metadata } from "next";
export const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";
export function metadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Nettur Opticals`,
      description,
      url: path,
      siteName: "Nettur Opticals",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/images/hero.webp",
          width: 1800,
          height: 2511,
          alt: "Illustrative eyewear portrait",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero.webp"],
    },
  };
}
