import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function GiftHighlights() {
  return (
    <section className="gift-highlights" aria-labelledby="gift-highlights-title">
      <header className="gift-highlights-heading">
        <h2 id="gift-highlights-title">Gifts that stand out</h2>
        <p>Find a pair they’ll love all year long.</p>
      </header>
      <div className="gift-product-grid">
        {products.slice(0, 4).map((product) => (
          <article className="gift-product-card" key={product.slug}>
            <Link
              className="gift-product-image"
              href={`/products/${product.slug}`}
              aria-label={`View ${product.name} sample style`}
            >
              <Image
                src={product.image}
                alt={product.alt}
                fill
                sizes="(max-width: 767px) 50vw, 25vw"
              />
            </Link>
            <div className="gift-product-copy">
              <div>
                <p>{product.categoryName}</p>
                <h3>
                  <Link href={`/products/${product.slug}`}>{product.name}</Link>
                </h3>
                <span>{product.colourShown}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
