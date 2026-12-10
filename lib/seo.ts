import type { Metadata } from "next";
export const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://netturopticals.vercel.app"
).replace(/\/$/, "");
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";
export const shareImage = {
  url: "/og/nettur-opticals.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Nettur Opticals — Visionary by design. Eyewear and personal optical guidance in Thalassery, Kerala.",
};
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
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}
