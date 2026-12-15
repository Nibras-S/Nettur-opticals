import { PageHero, Breadcrumbs } from "@/components/shared/ui";
import { site } from "@/data/site";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Privacy policy",
  "How information submitted through the Nettur Opticals website is used, including contact enquiries and third-party map and WhatsApp links.",
  "/privacy-policy",
);
export default function Privacy() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy policy" }]} />
      <PageHero
        label="YOUR INFORMATION, CONSIDERED"
        title="Privacy policy."
        description="This policy explains how information provided through this website is handled. Last updated: 4 December 2026."
      />
      <article className="wrap narrow prose" style={{ paddingBottom: 100 }}>
        <h2>Who we are</h2>
        <p>
          This website is for Nettur Opticals, {site.address} For privacy
          enquiries, email <a href={`mailto:${site.email}`}>{site.email}</a> or
          call <a href={`tel:${site.telephone}`}>{site.phone}</a>.
        </p>
        <h2>Information you choose to share</h2>
        <p>
          The enquiry form requests your name, phone number, an optional email
          address, enquiry category and message. We use this information to
          respond to your enquiry. Please do not include prescriptions, medical
          reports or other sensitive health information in the form.
        </p>
        <h2>Enquiry delivery</h2>
        <p>
          When email delivery is configured, enquiry details are sent to the
          store through Resend, our email delivery provider. If delivery is
          unavailable, the form shows an error and suggests calling or using
          WhatsApp. An error message is not a confirmation of delivery.
        </p>
        <p>
          The website does not create customer accounts or store enquiries in
          its own database. Messages may remain in the store’s email account and
          the delivery provider’s systems. Contact the store for questions about
          retention or to request deletion.
        </p>
        <h2>Technical information</h2>
        <p>
          The hosting service may process standard request information such as
          IP addresses and browser details to operate and secure the site. When
          configured, a rate limiting service processes a temporary hashed
          identifier to reduce abusive form submissions. Enquiry content is not
          included in that identifier.
        </p>
        <h2>External services</h2>
        <p>
          WhatsApp, Google Maps and email links take you to services with their
          own privacy policies. The embedded map connects to Google only after
          you choose to load it. Google may then receive your IP address and
          browser information. Fonts and illustrative photographs are served
          from this website.
        </p>
        <h2>Virtual try-on</h2>
        <p>
          If you choose to start virtual try-on, your browser asks for camera
          access. The live camera image is processed on your device to position
          a frame preview. This website does not upload or store the camera
          image. The face-tracking runtime is loaded from jsDelivr and its
          model from Google Cloud Storage; those services may receive standard
          connection information such as your IP address and browser details.
          You can deny or revoke camera access in your browser at any time. The
          preview is for style only and does not measure fit or assess
          prescription suitability.
        </p>
        <h2>Cookies and marketing</h2>
        <p>
          This version does not use analytics or advertising cookies, and form
          submissions do not subscribe you to marketing. Third-party services
          you choose to open may use their own cookies.
        </p>
        <h2>Your choices</h2>
        <p>
          You can contact the store to ask about, correct or request deletion of
          the personal information you have shared. Requests will be considered
          subject to applicable requirements. You may also choose to contact the
          store by phone instead of using this website’s form.
        </p>
        <h2>Changes to this policy</h2>
        <p>
          We may update this policy when the website’s features or service
          providers change. The date above indicates the latest revision.
        </p>
      </article>
    </>
  );
}
