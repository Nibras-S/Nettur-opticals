import ShapeGuide from "@/components/shared/shape-guide";
import DesignStories from "@/components/home/design-stories";
import Link from "next/link";
import {
  Glasses,
  HeartHandshake,
  Sparkles,
  Focus,
} from "lucide-react";
import {
  Button,
  Eyebrow,
  ImageNote,
  Timeline,
} from "@/components/shared/ui";
import CollectionExplorer from "@/components/home/collection-explorer";
import CollectionDiscovery from "@/components/home/collection-discovery";
import GiftHighlights from "@/components/home/gift-highlights";
import { approach } from "@/data/site";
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
        <div className="hero-image">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero.webp"
            aria-hidden="true"
          >
            <source
              src="/videos/heromobile.mp4"
              type="video/mp4"
              media="(max-width: 767px)"
            />
            <source src="/videos/desktophero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>Visionary by design</h1>
          <Button href="/collections">Explore our collection</Button>
        </div>
      </section>
      <CollectionDiscovery />
      <GiftHighlights />
      <CollectionExplorer />
      <ShapeGuide />
      <section className="section why-section wrap">
        <div className="section-heading">
          <div>
            <Eyebrow>THE NETTUR WAY</Eyebrow>
            <h2>
              Good vision.
              <br />
              <em>Thoughtfully considered.</em>
            </h2>
          </div>
          <p>
            Experience, care and an eye for detail.
            <br />
            It’s the way we see things.
          </p>
        </div>
        <div className="approach-grid">
          {approach.map((x, i) => {
            const Icon = [Glasses, Focus, HeartHandshake, Sparkles][i];
            return (
              <article key={x.title}>
                <Icon strokeWidth={1.2} size={34} />
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </article>
            );
          })}
        </div>
      </section>
      <DesignStories />
      <section className="section wrap home-legacy">
        <Eyebrow>A JOURNEY BUILT AROUND BETTER VISION</Eyebrow>
        <h2>
          Rooted in experience.
          <br />
          <em>Always looking ahead.</em>
        </h2>
        <Timeline />
        <div className="button-row">
          <Link className="underlined" href="/about">
            Discover our story
          </Link>
        </div>
      </section>
      <div className="wrap">
        <ImageNote />
      </div>
    </>
  );
}
