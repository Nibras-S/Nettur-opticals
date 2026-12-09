import ShapeGuide from "@/components/shared/shape-guide";
import { Button } from "@/components/shared/ui";
import CollectionExplorer from "@/components/home/collection-explorer";
import CollectionDiscovery from "@/components/home/collection-discovery";
import GiftHighlights from "@/components/home/gift-highlights";
import RayBanFeature from "@/components/home/rayban-feature";
import EditorialEyewear from "@/components/home/editorial-eyewear";
import FounderNote from "@/components/home/founder-note";
import BrandDirectory from "@/components/home/brand-directory";
import HeroVideo from "@/components/home/hero-video";
import { metadata as makeMetadata } from "@/lib/seo";
export const metadata = makeMetadata(
  "Eyewear & optical guidance in Thalassery",
  "Discover quality eyeglasses, sunglasses, contact lenses and personalised optical guidance at Nettur Opticals in Thalassery, Kerala.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>Visionary by design</h1>
          <Button href="/collections">Explore our collection</Button>
        </div>
      </section>
      <CollectionDiscovery />
      <GiftHighlights />
      <CollectionExplorer hideOnMobile />
      <ShapeGuide />
      <RayBanFeature />
      <BrandDirectory />
      <EditorialEyewear />
      <FounderNote />
    </>
  );
}
