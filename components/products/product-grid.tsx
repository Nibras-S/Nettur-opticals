import { Eyebrow } from "@/components/shared/ui";
import ProductCard from "@/components/products/product-card";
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
    <section className="section product-edit" id={id}>
      <div className="wrap">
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
            <ProductCard product={p} key={p.slug} />
          ))}
        </div>
        <p className="product-disclaimer">
          Illustrative styles, not confirmed inventory. Ask our team about similar
          products, pricing and availability.
        </p>
      </div>
    </section>
  );
}
