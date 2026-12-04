import {
  PageHero,
  Breadcrumbs,
  VisitCTA,
  ImageNote,
} from "@/components/shared/ui";
import Gallery from "@/components/shared/gallery";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Eyewear inspiration gallery",
  "Explore an illustrative gallery of eyewear styles and optical inspiration for the Nettur Opticals testing website.",
  "/gallery",
);
export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Gallery" }]} />
      <PageHero
        label="THE WORLD, THROUGH A DIFFERENT LENS"
        title="A little inspiration. A fresh perspective."
        description="Explore the mood behind our eyewear collection. This testing gallery uses stock photography; real store, laboratory and team photographs will be added when available."
      />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <Gallery />
        <ImageNote />
      </section>
      <VisitCTA />
    </>
  );
}
