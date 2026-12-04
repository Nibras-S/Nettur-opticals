import Link from "next/link";
import {
  PageHero,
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
      <PageHero
        label="FIND YOUR PERSPECTIVE"
        title="A frame for every side of you."
        description="For your everyday world and the moments beyond it. Discover eyewear categories, explore what speaks to you and let’s find your fit together."
      />
      <section className="wrap collection-grid" style={{ paddingBottom: 100 }}>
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
      <VisitCTA />
      <div className="wrap">
        <ImageNote />
      </div>
    </>
  );
}
