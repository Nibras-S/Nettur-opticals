import {
  PageHero,
  Eyebrow,
  Breadcrumbs,
  VisitCTA,
  ImageNote,
} from "@/components/shared/ui";
import { enquiryTopics, whatsapp, confirmedServices } from "@/data/site";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Eye care & optical services",
  "Enquire about optical guidance, frame fitting, lenses and current eye examination availability at Nettur Opticals in Thalassery.",
  "/eye-care",
);
export default function Care() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Eye care" }]} />
      <PageHero
        label="FOCUSED ON YOU"
        title="Personalised care. A clearer outlook."
        description="The right next step begins with a conversation. Speak to us about your eyewear needs and find out which optical and eye-care services are currently available."
        image="/images/contact-lenses.webp"
        alt="Close-up of an eye — illustrative photography"
      />
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <Eyebrow>EYE CARE & OPTICAL SERVICES</Eyebrow>
        <h2>
          Let’s find
          <br />
          <em>your next step.</em>
        </h2>
        <div className="feature-list">
          {enquiryTopics.map(([title, description]) => (
            <article className="feature-row" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <a
                className="underlined"
                href={whatsapp(title)}
                target="_blank"
                rel="noreferrer"
              >
                Ask our team
              </a>
            </article>
          ))}
        </div>
        {confirmedServices.map((s) => (
          <article key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.description}</p>
          </article>
        ))}
        <div className="note-box">
          Our company profile describes an eye clinic and optical selection
          facilities. Please confirm current examination services, professional
          availability and appointments directly with the store. This website
          provides product and service information and does not offer online
          diagnosis.
        </div>
      </section>
      <section className="section muted-section">
        <div className="wrap">
          <Eyebrow>A LITTLE MORE CLARITY</Eyebrow>
          <h2>Before your visit.</h2>
          <div className="faq-list">
            <details>
              <summary>Can I book an eye examination online?</summary>
              <p>
                Please contact the store to confirm whether examinations are
                currently available and arrange any appointment directly with
                the team.
              </p>
            </details>
            <details>
              <summary>What should I bring when choosing new eyewear?</summary>
              <p>
                If you have a current prescription or existing glasses, bring
                them along. Our team can discuss what information may be needed
                for your enquiry.
              </p>
            </details>
            <details>
              <summary>How do I ask about contact lenses?</summary>
              <p>
                Contact us with your enquiry and let us know whether you already
                wear contact lenses. Ask the team about suitability advice and
                current product availability.
              </p>
            </details>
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
