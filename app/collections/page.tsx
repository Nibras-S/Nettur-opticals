import ProductGrid from "@/components/products/product-grid";
import CollectionExplorer from "@/components/home/collection-explorer";
import ShapeGuide from "@/components/shared/shape-guide";
import DesignStories from "@/components/home/design-stories";
import Link from "next/link";
import {
  Photo,
  VisitCTA,
  Breadcrumbs,
  ImageNote,
} from "@/components/shared/ui";
import { collections, whatsapp } from "@/data/site";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Eyewear collections in Thalassery",
  "Explore eyeglasses, sunglasses, contact lenses and optical lenses at Nettur Opticals in Thalassery. Enquire about current styles and availability.",
  "/collections",
);
export default function Collections() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Collections" }]} />
      <CollectionExplorer asPage />
      <ProductGrid />
      <ShapeGuide />
      <section
        className="wrap collection-grid collection-directory"
        style={{ paddingBottom: 100 }}
      >
        {collections.map((c) => (
          <article className="collection-card" key={c.slug}>
            <Link
              href={`/collections/${c.slug}`}
              aria-label={`Explore ${c.title}`}
            >
              <Photo src={c.image} alt={c.alt} />
            </Link>
            <p className="eyebrow">{c.label}</p>
            <h2>
              <Link href={`/collections/${c.slug}`}>{c.title}</Link>
            </h2>
            <p>{c.description}</p>
            <div className="button-row">
              <Link className="button" href={`/collections/${c.slug}`}>
                Explore the collection
              </Link>
              <a
                href={whatsapp(c.title)}
                className="underlined"
                target="_blank"
                rel="noreferrer"
              >
                Enquire now
              </a>
            </div>
          </article>
        ))}
      </section>
      <DesignStories />
      <VisitCTA />
      <div className="wrap">
        <ImageNote />
      </div>
    </>
  );
}
