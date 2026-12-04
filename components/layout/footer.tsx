import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Logo } from "./header";
import { site, navigation, collections, whatsapp } from "@/data/site";
export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Logo footer />
            <p>
              Thoughtfully chosen eyewear.
              <br />A clearer way to see the world.
            </p>
            <span className="tagline">{site.tagline}</span>
          </div>
          <div>
            <h2>Discover</h2>
            {navigation
              .filter(([, href]) => !["/", "/contact"].includes(href))
              .map(([name, href]) => (
                <Link href={href} key={href}>
                  {name}
                </Link>
              ))}
          </div>
          <div>
            <h2>Collections</h2>
            {collections.map((x) => (
              <Link href={`/collections/${x.slug}`} key={x.slug}>
                {x.title}
              </Link>
            ))}
            <Link href="/products">The style edit</Link>
            <h2 className="footer-subheading">Enquiries</h2>
            <Link href="/eye-care">Eye care & optical guidance</Link>
          </div>
          <div>
            <h2>Let’s connect</h2>
            <a href={`tel:${site.telephone}`}>{site.phone}</a>
            {site.landlines.map((p) => (
              <a href={`tel:${p.href}`} key={p.href}>
                {p.label}
              </a>
            ))}
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p>{site.address}</p>
            <a href={site.maps} target="_blank" rel="noreferrer">
              Find our store
            </a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} Nettur Opticals.</span>
          <span>Thalassery, Kerala · A fresh perspective.</span>
          <Link href="/privacy-policy">Privacy policy</Link>
        </div>
      </footer>
      <div className="floating-actions">
        <a
          className="floating-call"
          href={`tel:${site.telephone}`}
          aria-label="Call Nettur Opticals"
        >
          <Phone size={20} />
        </a>
        <a
          className="floating-whatsapp"
          href={whatsapp()}
          target="_blank"
          rel="noreferrer"
          aria-label="Enquire on WhatsApp"
        >
          <MessageCircle size={23} />
          <span>Let’s talk</span>
        </a>
      </div>
    </>
  );
}
