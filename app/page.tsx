import Link from "next/link";
import Image from "next/image";
import {
  Glasses,
  ScanEye,
  HeartHandshake,
  MapPin,
  Sparkles,
  Focus,
} from "lucide-react";
import {
  Button,
  Eyebrow,
  Photo,
  VisitCTA,
  ImageNote,
  Timeline,
} from "@/components/shared/ui";
import CollectionExplorer from "@/components/home/collection-explorer";
import { approach, site, whatsapp, brands } from "@/data/site";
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
          <Image
            src="/images/hero.webp"
            alt="Fashion portrait of a woman wearing oversized sunglasses — illustrative photography"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 70vw"
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <Eyebrow light>THE ART OF SEEING BETTER</Eyebrow>
          <h1>
            A legacy of vision.
            <br />A future of
            <br />
            <em>clarity.</em>
          </h1>
          <p>
            Quality eyewear. Personal guidance. A fresh perspective.
            <br className="desktop-break" /> Discover a clearer world with
            Nettur Opticals.
          </p>
          <div className="button-row">
            <Button href="/collections">Explore collections</Button>
            <Button href="/contact" outline>
              Visit our store
            </Button>
          </div>
        </div>
        <div className="hero-bottom">
          <span>
            <MapPin size={15} /> THALASSERY, KERALA
          </span>
          <span>WE MAKE BETTER VISIONS.</span>
          <a href="#intro" className="scroll-cue">
            SCROLL TO DISCOVER{" "}
            <span className="scroll-line" aria-hidden="true" />
          </a>
        </div>
        <span className="hero-caption">An illustrative point of view.</span>
      </section>
      <div className="promise-strip">
        <span>
          <Glasses />
          Thoughtfully chosen eyewear
        </span>
        <span>
          <ScanEye />
          Optical experience
        </span>
        <span>
          <HeartHandshake />
          Personal attention
        </span>
        <span>
          <MapPin />
          Rooted in Thalassery
        </span>
      </div>
      <section className="section intro-section wrap" id="intro">
        <div className="intro-visual">
          <Photo
            src="/images/man.webp"
            alt="A man wearing eyeglasses — illustrative portrait"
            className="intro-photo"
          />
          <div className="photo-tag">
            <Glasses strokeWidth={1} />
            <span>
              A little more you.
              <br />A little more clarity.
            </span>
          </div>
        </div>
        <div className="intro-copy">
          <Eyebrow>A CLEARER POINT OF VIEW</Eyebrow>
          <h2>
            More than eyewear.
            <br />
            <em>
              A commitment to
              <br />
              better vision.
            </em>
          </h2>
          <p>
            At Nettur Opticals, we believe that clear vision deserves thoughtful
            care. Our journey brings together optical experience, a commitment
            to quality and an understanding that every pair of eyes is
            different.
          </p>
          <p>
            From a frame that feels right to lenses that suit your everyday, we
            make the experience comfortable, informed and personal.
          </p>
          <Link href="/about" className="underlined">
            The Nettur story
          </Link>
          <div className="intro-signature">
            Rooted in experience. Focused on you.
          </div>
        </div>
      </section>
      <CollectionExplorer />
      <section className="care-section">
        <div className="wrap care-layout">
          <div className="care-copy">
            <Eyebrow light>GOOD VISION STARTS WITH A CONVERSATION</Eyebrow>
            <h2>
              Personal attention.
              <br />
              <em>A better outlook.</em>
            </h2>
            <p>
              Choosing eyewear is personal. We’re here to listen, help you
              understand your options and bring a little clarity to your next
              step.
            </p>
            <div className="care-links">
              {[
                "Frame selection & fitting",
                "Optical lens enquiries",
                "Contact lens guidance",
              ].map((x) => (
                <Link key={x} href="/eye-care">
                  <span>{x}</span>
                  <span aria-hidden="true">+</span>
                </Link>
              ))}
            </div>
            <Button href="/eye-care" outline>
              Explore optical guidance
            </Button>
            <p className="care-note">
              For examination availability and other services, please contact
              the store.
            </p>
          </div>
          <Photo
            src="/images/eyeglasses.webp"
            alt="Eyeglasses illustrating thoughtful frame selection"
            className="care-photo"
          />
        </div>
      </section>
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
      <section className="technology-teaser wrap">
        <Photo
          src="/images/lenses.webp"
          alt="Detail of an optical frame and lenses — illustrative photography"
        />
        <div>
          <Eyebrow>BEHIND THE CLARITY</Eyebrow>
          <h2>
            An eye for detail.
            <br />
            <em>A history of precision.</em>
          </h2>
          <p>
            Our story began with optical manufacturing and grew into
            distribution and personal optical guidance. That background
            continues to inform how we think about quality.
          </p>
          <Button href="/technology">Discover our approach</Button>
        </div>
      </section>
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
      <section className="brand-teaser section wrap">
        <Eyebrow>A WORLD OF POSSIBILITIES</Eyebrow>
        <h2>
          Quality choices.
          <br />
          <em>Your personal style.</em>
        </h2>
        <p>
          Looking for a particular frame or lens brand?
          <br />
          Let’s talk about what’s currently available in store.
        </p>
        {brands.length > 0 && (
          <div className="brand-grid">
            {brands.map((x) => (
              <div key={x.name}>{x.name}</div>
            ))}
          </div>
        )}
        <div className="button-row">
          <Button href="/brands" outline>
            Explore our brand approach
          </Button>
          <a
            className="underlined"
            href={whatsapp("current eyewear brands and availability")}
            target="_blank"
            rel="noreferrer"
          >
            Ask about a brand
          </a>
        </div>
      </section>
      <VisitCTA />
      <div className="wrap">
        <ImageNote />
      </div>
    </>
  );
}
