import ProductGrid from "@/components/products/product-grid";
import type { ProductFilterSelections } from "@/components/products/product-grid";
import { catalogProducts } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import { collections, whatsapp } from "@/data/site";
import {
  Eyebrow,
  Photo,
  Breadcrumbs,
  VisitCTA,
  ImageNote,
} from "@/components/shared/ui";
import { metadata as meta } from "@/lib/seo";
export function generateStaticParams() {
  return collections.map((x) => ({ slug: x.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  return c
    ? meta(
        `${c.title} in Thalassery`,
        `${c.description} Explore ${c.title.toLowerCase()} with Nettur Opticals in Thalassery.`,
        `/collections/${slug}`,
      )
    : { title: "Collection not found" };
}
export default async function Category({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  const firstQueryValue = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;
  const audience = firstQueryValue(query.audience)?.toLowerCase();
  const shape = firstQueryValue(query.shape)?.toLowerCase();
  const brand = firstQueryValue(query.brand)?.toLowerCase();
  const lensType = firstQueryValue(query.lensType)?.toLowerCase();
  const power = firstQueryValue(query.power)?.toLowerCase();
  const feature = firstQueryValue(query.feature)?.toLowerCase();
  const initialFilters: ProductFilterSelections = {};
  if (["men", "women", "kids", "unisex"].includes(audience ?? "")) {
    initialFilters.audience = [audience!.replace(/^./, (letter) => letter.toUpperCase())];
  }
  if (["square", "rectangle", "round", "cat-eye", "aviator", "geometric"].includes(shape ?? "")) {
    initialFilters.shape = [shape === "cat-eye" ? "Cat-eye" : shape!.replace(/^./, (letter) => letter.toUpperCase())];
  }
  const demoBrandFilters: Record<string, string> = {
    "ray-ban": "Ray-Ban",
    "ray-ban-meta": "Ray-Ban Meta",
    "oakley-meta": "Oakley Meta",
    "emporio-armani": "Emporio Armani",
    fastrack: "Fastrack",
    esprit: "Esprit",
    police: "Police",
  };
  if (brand && demoBrandFilters[brand]) {
    initialFilters.brand = [demoBrandFilters[brand]];
  }
  if (["distance", "toric", "multifocal", "color", "solution", "accessory"].includes(lensType ?? "")) {
    initialFilters.lensType = [lensType!.replace(/^./, (letter) => letter.toUpperCase())];
  }
  if (["prescription", "zero power"].includes(power ?? "")) {
    initialFilters.power = [power === "zero power" ? "Zero Power" : "Prescription"];
  }
  if (["polarized", "prescription-sun", "clubmaster"].includes(feature ?? "")) {
    initialFilters.feature = [
      feature === "prescription-sun"
        ? "Prescription Sun"
        : feature!.replace(/^./, (letter) => letter.toUpperCase()),
    ];
  }
  const showProductsFirst =
    slug === "eyeglasses" || slug === "sunglasses" || slug === "contact-lenses";
  return (
    <div
      className={`category-page ${showProductsFirst ? "category-page-direct" : ""}`}
    >
      {!showProductsFirst && (
        <Breadcrumbs
          items={[
            { name: "Collections", href: "/collections" },
            { name: c.title },
          ]}
        />
      )}
      {!showProductsFirst && (
        <section className="category-detail wrap">
          <div className="category-product-image">
            <Photo src={c.image} alt={c.alt} priority />
            <span>
              Illustrative photography · Enquire for current availability
            </span>
          </div>
          <div className="category-detail-copy">
            <Eyebrow>{c.label}</Eyebrow>
            <h1 className="editorial-title">{c.title}</h1>
            <h2>{c.headline}</h2>
            <p>{c.intro}</p>
            <div className="category-reassurance">
              <span>Personal guidance</span>
              <span>Explore in store</span>
            </div>
            <a
              className="button"
              href={whatsapp(c.title)}
              target="_blank"
              rel="noreferrer"
            >
              Enquire about {c.title.toLowerCase()}
            </a>
            <Link className="underlined" href="/contact">
              Visit our Thalassery store
            </Link>
            <details className="category-question">
              <summary>How do I find the right option?</summary>
              <p>
                Bring your preferences and any current prescription to the store.
                Our team can discuss the choices available and guide your next
                step.
              </p>
            </details>
          </div>
        </section>
      )}
      <ProductGrid
        key={`${slug}:${JSON.stringify(initialFilters)}`}
        items={catalogProducts.filter((product) => product.category === slug)}
        title={c.title}
        label="SHOP THE COLLECTION"
        intro={showProductsFirst ? "" : undefined}
        disclaimer={
          showProductsFirst
            ? "Demo prices and filter tags are sample data for layout only. Nettur pricing, stock and availability are unconfirmed; please enquire before purchasing."
            : undefined
        }
        initialFilters={initialFilters}
      />
      {!showProductsFirst && (
        <>
          <section className="muted-section section">
        <div className="wrap">
          <Eyebrow>CONSIDERED FOR YOU</Eyebrow>
          <h2>
            It starts with
            <br />
            <em>your point of view.</em>
          </h2>
          <div className="details-grid">
            {c.details.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="button-row">
            <a
              href={whatsapp(c.title)}
              className="button"
              target="_blank"
              rel="noreferrer"
            >
              Enquire about {c.title.toLowerCase()}
            </a>
            <Link href="/contact" className="underlined">
              Find our store
            </Link>
          </div>
          <p className="intro-text">
            Images show illustrative styles. Please contact the store for
            current products, brands and availability.
          </p>
        </div>
      </section>
      <section className="section wrap">
        <Eyebrow>MORE TO DISCOVER</Eyebrow>
        <h2>
          Another way
          <br />
          <em>to see things.</em>
        </h2>
        <div className="details-grid">
          {collections
            .filter((x) => x.slug !== slug)
            .map((x) => (
              <article key={x.slug}>
                <Link href={`/collections/${x.slug}`}>
                  <Photo src={x.image} alt={x.alt} className="related-photo" />
                  <h3 style={{ marginTop: 20 }}>{x.title}</h3>
                  <p>{x.description}</p>
                  <span className="underlined" style={{ marginTop: 20 }}>
                    Explore {x.title.toLowerCase()}
                  </span>
                </Link>
              </article>
            ))}
        </div>
          </section>
          <VisitCTA />
          <div className="wrap">
            <ImageNote />
          </div>
        </>
      )}
    </div>
  );
}
