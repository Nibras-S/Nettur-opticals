import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogProducts } from "@/data/products";
import ProductDetailView from "@/components/products/product-detail-view";
import ProductGrid from "@/components/products/product-grid";
import { metadata as meta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalogProducts
    .filter((product) => product.category !== "contact-lenses")
    .map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = catalogProducts.find((p) => p.slug === slug);
  if (!p) return { title: "Style not found" };
  const m = meta(
    `${p.name} — sample ${p.categoryName.toLowerCase()} style`,
    p.description,
    `/products/${slug}`,
  );
  return {
    ...m,
    robots: { index: false, follow: true },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = catalogProducts.find((p) => p.slug === slug);
  if (!p || p.category === "contact-lenses") notFound();

  return (
    <>
      <ProductDetailView product={p} />
      <ProductGrid
        items={catalogProducts.filter((item) => item.slug !== p.slug && item.category !== "contact-lenses")}
        title="Another point of view."
        label="YOU MAY ALSO LIKE"
        showControls={false}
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
