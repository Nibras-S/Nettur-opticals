import Link from "next/link";
import { Photo, Eyebrow } from "@/components/shared/ui";
import { products, type Product } from "@/data/products";
export default function ProductGrid({
  items = products,
  title = "The style edit.",
  label = "A CLOSER LOOK",
  id = "styles",
}: {
  items?: Product[];
  title?: string;
  label?: string;
  id?: string;
}) {
  if (!items.length) return null;
  return (
    <section className="section wrap product-edit" id={id}>
      <div className="section-heading">
        <div>
          <Eyebrow>{label}</Eyebrow>
          <h2 className="editorial-title">{title}</h2>
        </div>
        <p>
          Explore a look you love.
          <br />
          Sample styles for inspiration.
        </p>
      </div>
      <div className="product-grid">
        {items.map((p) => (
          <article className="product-card" key={p.slug}>
            <Link
              href={`/products/${p.slug}`}
              className="product-card-image"
              aria-label={`View ${p.name} sample style`}
            >
              <Photo
                src={p.image}
                alt={p.alt}
                sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw"
              />
              <span className="sample-badge">Sample style</span>
            </Link>
            <div className="product-card-copy">
              <div>
                <p>
                  {p.categoryName} · {p.silhouette}
                </p>
                <h3>
                  <Link href={`/products/${p.slug}`}>{p.name}</Link>
                </h3>
                <span>{p.colourShown}</span>
              </div>
              <Link className="underlined" href={`/products/${p.slug}`}>
                View details
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className="product-disclaimer">
        Illustrative styles, not confirmed inventory. Ask our team about similar
        products, pricing and availability.
      </p>
    </section>
  );
}
