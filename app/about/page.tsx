import {
  PageHero,
  Eyebrow,
  Photo,
  Timeline,
  VisitCTA,
  Breadcrumbs,
  ImageNote,
} from "@/components/shared/ui";
import { approach, site } from "@/data/site";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "About Nettur Opticals",
  "Discover the optical manufacturing and distribution background behind Nettur Opticals, an established optical business in Thalassery, Kerala.",
  "/about",
);
export default function About() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About us" }]} />
      <PageHero
        label="THE NETTUR STORY"
        title="A journey built around better vision."
        description="Optical experience. Thoughtful choices. Personal attention. Our story is shaped by a simple commitment: helping people see better."
        image="/images/man.webp"
        alt="Portrait of a man in eyeglasses — illustrative photography"
      />
      <section className="section muted-section">
        <div className="wrap split-section">
          <div>
            <Eyebrow>OUR BEGINNINGS. YOUR NEXT CHAPTER.</Eyebrow>
            <h2>
              Rooted in experience.
              <br />
              <em>Looking ahead.</em>
            </h2>
          </div>
          <div className="prose">
            <p>
              Nettur Opticals is an established optical business in Thalassery,
              Kerala. Beginning with optical manufacturing, the company expanded
              into the distribution of high-grade optical products.
            </p>
            <p>
              Our company profile describes an eye clinic, a glass studio for
              frame, lens and contact lens selection, and an optical laboratory.
              This background reflects a longstanding interest in technology,
              product quality and personal guidance.
            </p>
            <p>
              Today, the conversation starts with you: what feels comfortable,
              what suits your routine and how we can help you make an informed
              choice.
            </p>
            {site.establishedYear && (
              <p>Established in {site.establishedYear}.</p>
            )}
          </div>
        </div>
      </section>
      <section className="section wrap">
        <Eyebrow>A CONTINUING PERSPECTIVE</Eyebrow>
        <h2>
          A journey of
          <br />
          <em>thoughtful progress.</em>
        </h2>
        <Timeline />
      </section>
      <section className="section muted-section">
        <div className="wrap">
          <Eyebrow>WHAT MATTERS TO US</Eyebrow>
          <h2>
            Care in every
            <br />
            <em>little detail.</em>
          </h2>
          <div className="details-grid">
            {approach.slice(0, 3).map((x) => (
              <article key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap split-section">
        <Photo
          src="/images/eyeglasses.webp"
          alt="Eyeglass frames — illustrative photography"
        />
        <div>
          <Eyebrow>YOUR POINT OF VIEW</Eyebrow>
          <h2>
            Every frame
            <br />
            <em>has a story.</em>
          </h2>
          <p className="intro-text">
            Make the next one yours. Discover our collection categories and
            visit the store for personal guidance on your choices.
          </p>
          <div className="button-row">
            <a href="/collections" className="button">
              Explore collections
            </a>
          </div>
        </div>
      </section>
      <VisitCTA />
      <div className="wrap">
        <ImageNote />
      </div>
    </>
  );
}
