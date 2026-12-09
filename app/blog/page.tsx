import Link from "next/link";
import { Breadcrumbs, Button, Eyebrow, Photo, VisitCTA } from "@/components/shared/ui";
import { metadata as meta } from "@/lib/seo";

export const metadata = meta(
  "Optical guidance and better vision",
  "Choosing eyewear is personal. Explore frame fitting, optical lens and contact lens guidance from Nettur Opticals.",
  "/blog",
);

const topics = [
  "Frame selection & fitting",
  "Optical lens enquiries",
  "Contact lens guidance",
];

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Blog" }]} />
      <article className="care-section">
        <div className="wrap care-layout">
          <div className="care-copy">
            <Eyebrow light>GOOD VISION STARTS WITH A CONVERSATION</Eyebrow>
            <h1>
              Personal attention.
              <br />
              <em>A better outlook.</em>
            </h1>
            <p>
              Choosing eyewear is personal. We’re here to listen, help you
              understand your options and bring a little clarity to your next
              step.
            </p>
            <div className="care-links">
              {topics.map((topic) => (
                <Link key={topic} href="/eye-care">
                  <span>{topic}</span>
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
      </article>
      <VisitCTA />
    </>
  );
}
