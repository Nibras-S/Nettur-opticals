import Link from "next/link";
import { Breadcrumbs, PageHero, VisitCTA } from "@/components/shared/ui";
import ProductGrid from "@/components/products/product-grid";
import { products } from "@/data/products";
import { frameShapes } from "@/data/discovery";
import { whatsapp } from "@/data/site";
import { metadata as meta } from "@/lib/seo";
export const metadata = {
  ...meta(
    "The style edit — sample eyewear",
    "Explore illustrative eyewear styles and view their details. Ask Nettur Opticals about similar products, pricing and current availability.",
    "/products",
  ),
  robots: { index: false, follow: true },
};
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ shape?: string | string[] }>;
}) {
  const params = await searchParams;
  const requested =
    typeof params.shape === "string" ? params.shape.toLowerCase().trim() : "";
  const shapes = Array.from(
    new Set([
      ...frameShapes.map((shape) => shape.name),
      ...products.map((product) => product.silhouette),
    ]),
  );
  const selected = shapes.find((shape) => shape.toLowerCase() === requested);
  const filtered = requested
    ? products.filter(
        (product) =>
          selected &&
          product.silhouette.toLowerCase() === selected.toLowerCase(),
      )
    : products;
  return (
    <>
      <Breadcrumbs
        items={[
          {
            name: "The style edit",
            ...(requested ? { href: "/products" } : {}),
          },
          ...(requested
            ? [{ name: selected ? `${selected} styles` : "Shape not found" }]
            : []),
        ]}
      />
      <PageHero
        label="A LITTLE INSPIRATION"
        title={
          selected
            ? `${selected} styles. Your perspective.`
            : "Find a look that feels like you."
        }
        description="Explore the sample styles, then open a product to view its images, details and enquiry options. Photography is illustrative; availability can be confirmed with our team."
      />
      <section
        className="wrap style-filter-section"
        aria-label="Browse by frame shape"
      >
        <nav className="style-filters" aria-label="Frame shapes">
          <Link href="/products" aria-current={!requested ? "page" : undefined}>
            All styles
          </Link>
          {shapes.map((shape) => (
            <Link
              key={shape}
              href={`/products?shape=${encodeURIComponent(shape.toLowerCase())}`}
              aria-current={shape === selected ? "page" : undefined}
            >
              {shape}
            </Link>
          ))}
        </nav>
        <p className="style-result-count" role="status">
          {filtered.length} sample {filtered.length === 1 ? "style" : "styles"}
          {selected ? ` · ${selected}` : ""}
        </p>
      </section>
      {filtered.length ? (
        <ProductGrid
          items={filtered}
          title={
            selected
              ? `Explore ${selected.toLowerCase()} styles.`
              : "Explore the styles."
          }
        />
      ) : (
        <section className="wrap style-empty">
          <h2 className="editorial-title">
            {selected
              ? "More perspectives to come."
              : "This shape isn’t listed."}
          </h2>
          <p>
            {selected
              ? `We haven’t added any ${selected.toLowerCase()} sample styles yet. You can browse the other shapes or ask our team about current options in store.`
              : "Choose a shape above or browse all sample styles to continue exploring."}
          </p>
          <div className="button-row">
            <Link className="button" href="/products">
              Browse all styles
            </Link>
            {selected && (
              <a
                className="underlined"
                href={whatsapp(
                  `${selected.toLowerCase()} frame styles and current availability`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                Ask about this shape
              </a>
            )}
          </div>
        </section>
      )}
      <VisitCTA />
    </>
  );
}
