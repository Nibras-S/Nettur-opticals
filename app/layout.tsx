import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { CartProvider } from "@/components/cart/cart-context";
import CartDrawer from "@/components/cart/cart-drawer";
import WishlistDrawer from "@/components/cart/wishlist-drawer";
import MainMotion from "@/components/shared/main-motion";
import { baseUrl, indexable, shareImage } from "@/lib/seo";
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
  openGraph: {
    title: "Nettur Opticals",
    description:
      "We Make Better Visions. Eyewear and personal optical guidance in Thalassery, Kerala.",
    url: baseUrl,
    siteName: "Nettur Opticals",
    type: "website",
    locale: "en_IN",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nettur Opticals",
    description: "We Make Better Visions.",
    images: [shareImage.url],
  },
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
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/branding/nettur-logo.png`,
          width: 329,
          height: 78,
        },
        image: `${baseUrl}${shareImage.url}`,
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
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/branding/nettur-logo.png`,
          width: 329,
          height: 78,
        },
        image: `${baseUrl}${shareImage.url}`,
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
        <CartProvider>
          <Header />
          <MainMotion>{children}</MainMotion>
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
        </CartProvider>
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
