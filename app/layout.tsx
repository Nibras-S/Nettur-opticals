import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { baseUrl, indexable } from "@/lib/seo";
import { site } from "@/data/site";
import "./globals.css";
const poppins = localFont({
  src: [
    {
      path: "../public/fonts/poppins-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/poppins-semibold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Nettur Opticals | A fresh perspective in Thalassery",
    template: "%s | Nettur Opticals",
  },
  description:
    "Discover eyewear and personal optical guidance at Nettur Opticals, Thalassery, Kerala.",
  robots: { index: indexable, follow: indexable },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Optician",
        "@id": `${baseUrl}/#store`,
        name: site.name,
        url: baseUrl,
        telephone: site.telephone,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "City Tower, near Sangamam Auditorium, Good Shed Road, Palissery",
          addressLocality: "Thalassery",
          addressRegion: "Kerala",
          postalCode: "670101",
          addressCountry: "IN",
        },
      },
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: site.name,
        url: baseUrl,
        email: site.email,
        telephone: site.telephone,
      },
    ],
  };
  return (
    <html lang="en">
      <body className={poppins.variable}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
