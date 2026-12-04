import {
  PageHero,
  Eyebrow,
  Photo,
  Breadcrumbs,
  VisitCTA,
  ImageNote,
} from "@/components/shared/ui";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Our technology & optical background",
  "Learn about Nettur Opticals’ optical laboratory and lens manufacturing background, with an emphasis on modern technology and quality.",
  "/technology",
);
export default function Technology() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Our technology" }]} />
      <PageHero
        label="PRECISION BEHIND THE PERSPECTIVE"
        title="Where optical experience meets precision."
        description="A background in optical manufacturing. A continuing focus on quality. An appreciation for the details that help bring your world into focus."
        image="/images/lenses.webp"
        alt="Eyeglasses illustrating optical precision, not Nettur equipment"
      />
      <section className="section muted-section">
        <div className="wrap split-section">
          <div>
            <Eyebrow>BUILT ON OPTICAL EXPERIENCE</Eyebrow>
            <h2>
              Behind every lens,
              <br />
              <em>a considered approach.</em>
            </h2>
          </div>
          <div className="prose">
            <p>
              Nettur Opticals began with optical manufacturing and later
              expanded into the distribution of high-grade optical products.
              That foundation gives context to the company’s focus on product
              quality.
            </p>
            <p>
              The company profile describes an optical laboratory for lens
              manufacturing and a glass studio for computerised frame, lens and
              contact lens selection.
            </p>
            <p>
              For current facilities, lens options and service capabilities,
              please speak directly with the store team.
            </p>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <Eyebrow>THE DETAILS THAT MATTER</Eyebrow>
        <h2>
          A thoughtful process.
          <br />
          <em>A personal result.</em>
        </h2>
        <div className="details-grid">
          {[
            [
              "Understanding",
              "We begin with a conversation about your prescription, your preferences and your everyday routine.",
            ],
            [
              "Selection",
              "Discuss the lens and frame options currently available, with guidance to make an informed choice.",
            ],
            [
              "Attention",
              "An optical background and an interest in modern technology underpin our quality-focused approach.",
            ],
          ].map(([h, p]) => (
            <article key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <VisitCTA />
      <div className="wrap">
        <ImageNote />
      </div>
    </>
  );
}
