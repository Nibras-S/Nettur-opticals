import Link from "next/link";
import { notFound } from "next/navigation";
import { Glasses, MessageCircle, MapPin } from "lucide-react";
import { products, productEnquiry } from "@/data/products";
import { whatsapp } from "@/data/site";
import { Breadcrumbs, Eyebrow } from "@/components/shared/ui";
import ProductGallery from "@/components/products/product-gallery";
import ProductGrid from "@/components/products/product-grid";
import { metadata as meta } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) return { title: "Style not found" };
  const m = meta(
    `${p.name} — sample ${p.categoryName.toLowerCase()} style`,
    p.description,
    `/products/${slug}`,
  );
  return {
    ...m,
    robots: { index: false, follow: true },
    openGraph: { ...m.openGraph, images: [{ url: p.image, alt: p.alt }] },
  };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Collections", href: "/collections" },
          { name: p.categoryName, href: `/collections/${p.category}` },
          { name: p.name },
        ]}
      />
      <section className="product-detail wrap">
        <ProductGallery product={p} />
        <div className="product-information">
          <Eyebrow>{p.categoryName.toUpperCase()} / STYLE INSPIRATION</Eyebrow>
          <h1 className="editorial-title">{p.name}</h1>
          <p className="product-subtitle">{p.silhouette} silhouette</p>
          <div className="product-price">
            <span>Price on enquiry</span>
            <p>Confirm current pricing and similar styles with our team.</p>
          </div>
          <p className="product-description">{p.description}</p>
          <dl className="product-attributes">
            <div>
              <dt>Colour shown</dt>
              <dd>{p.colourShown}</dd>
            </div>
            <div>
              <dt>Frame size</dt>
              <dd>Confirm your fit in store</dd>
            </div>
          </dl>
          <details className="product-fit-guide">
            <summary>A little guidance on fit</summary>
            <p>
              Frame width, bridge fit and how the arms sit all affect comfort.
              If you have a pair that fits well, bring it along so our team can
              help you compare. Exact measurements for this sample image are not
              available.
            </p>
          </details>
          <div className="product-service-strip">
            <span>
              <Glasses size={21} strokeWidth={1.3} />
              Personal guidance
            </span>
            <span>
              <MapPin size={21} strokeWidth={1.3} />
              Try similar styles in store
            </span>
          </div>
          <a
            className="button product-enquiry"
            href={whatsapp(productEnquiry(p))}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Enquire about this style
          </a>
          <a
            className="product-lens-enquiry underlined"
            href={whatsapp(`lens options for a style similar to ${p.name}`)}
            target="_blank"
            rel="noreferrer"
          >
            Ask about lens options
          </a>
          <div className="product-sample-notice">
            <strong>A little inspiration, first.</strong>
            <p>
              This is a sample style from stock photography, not a confirmed
              Nettur product listing. Our team can help with similar available
              frames, colours, sizes and prices.
            </p>
          </div>
          <div className="product-accordions">
            <details>
              <summary>Lens choices & suitability</summary>
              <p>
                Discuss your prescription and daily routine with our team. Lens
                availability and suitability depend on the selected frame and
                your individual requirements.
              </p>
            </details>
            <details>
              <summary>Availability & visiting the store</summary>
              <p>
                Contact us to confirm similar products and current opening hours
                before visiting our Thalassery store. No online purchase or
                reservation is made on this page.
              </p>
              <Link className="underlined" href="/contact">
                Store details & directions
              </Link>
            </details>
          </div>
        </div>
      </section>
      <ProductGrid
        items={products.filter((item) => item.slug !== p.slug)}
        title="Another point of view."
        label="YOU MAY ALSO LIKE"
      />
      <div className="wrap product-back">
        <Link className="underlined" href={`/collections/${p.category}`}>
          Back to {p.categoryName.toLowerCase()}
        </Link>
        <Link className="underlined" href="/products">
          Browse all sample styles
        </Link>
      </div>
    </>
  );
}
