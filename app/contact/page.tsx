import { Phone, MessageCircle } from "lucide-react";
import { Breadcrumbs, PageHero } from "@/components/shared/ui";
import { site, whatsapp } from "@/data/site";
import ContactForm from "@/components/shared/contact-form";
import StoreMap from "@/components/shared/store-map";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Visit & contact Nettur Opticals, Thalassery",
  "Find Nettur Opticals at City Tower, Good Shed Road, Thalassery. Call +91 98461 12555, send a WhatsApp enquiry or get directions to our store.",
  "/contact",
);
export default function Contact() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact" }]} />
      <PageHero
        label="A CONVERSATION AWAY"
        title="A fresh perspective starts here."
        description="Drop in, give us a call or send a little hello. We’d love to help you find your next pair and answer your optical enquiries."
      />
      <section className="wrap contact-layout">
        <div>
          <div className="contact-block">
            <h2>FIND OUR STORE</h2>
            <p>{site.address}</p>
            <a
              href={site.maps}
              className="underlined"
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </div>
          <div className="contact-block">
            <h2>GIVE US A CALL</h2>
            <a href={`tel:${site.telephone}`}>{site.phone}</a>
            {site.landlines.map((x) => (
              <a href={`tel:${x.href}`} key={x.href}>
                {x.label}
              </a>
            ))}
          </div>
          <div className="contact-block">
            <h2>WRITE TO US</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="contact-block">
            <h2>PLAN YOUR VISIT</h2>
            <p>
              {site.hours ||
                "Please call the store to confirm opening hours and service availability before your visit."}
            </p>
          </div>
          <div className="button-row">
            <a
              href={whatsapp()}
              className="button"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp us
            </a>
            <a href={`tel:${site.telephone}`} className="button button-outline">
              <Phone size={16} />
              Call the store
            </a>
          </div>
        </div>
        <ContactForm />
      </section>
      <section className="map-section">
        <div className="wrap">
          <StoreMap />
        </div>
      </section>
    </>
  );
}
