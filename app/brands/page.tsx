import Image from "next/image";
import {
  PageHero,
  Breadcrumbs,
  VisitCTA,
  Eyebrow,
} from "@/components/shared/ui";
import { brands, whatsapp } from "@/data/site";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Eyewear & lens brand enquiries",
  "Looking for a particular eyewear or lens brand in Thalassery? Contact Nettur Opticals for confirmed current stock and availability.",
  "/brands",
);
export default function Brands() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Our brands" }]} />
      <PageHero
        label="A CONSIDERED SELECTION"
        title="Quality brands. Thoughtful choices."
        description="The right eyewear brings together design, comfort and your personal preferences. Let’s explore the possibilities together."
      />
      {brands.length ? (
        <section className="wrap section">
          <div className="brand-grid">
            {brands.map((b) => (
              <div key={b.name}>
                <Image src={b.logo} alt={b.name} width={160} height={80} />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="wrap empty-brands">
          <div>
            <Eyebrow>SOMETHING PARTICULAR IN MIND?</Eyebrow>
            <h2>
              Your favourite style.
              <br />
              <em>Let’s find out more.</em>
            </h2>
          </div>
          <div>
            <p>
              Ask our team about the eyewear and optical lens brands currently
              available in store. We can help with current stock, frame
              preferences and lens enquiries.
            </p>
            <div className="button-row">
              <a
                className="button"
                href={whatsapp("eyewear brands and current availability")}
                target="_blank"
                rel="noreferrer"
              >
                Ask about a brand
              </a>
            </div>
          </div>
        </section>
      )}
      <VisitCTA />
    </>
  );
}
