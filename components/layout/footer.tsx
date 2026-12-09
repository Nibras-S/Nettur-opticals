import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, whatsapp } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-newsletter">
        <p className="footer-kicker">STAY IN TOUCH</p>
        <h2>Let’s find your next perspective.</h2>
        <p>Questions about frames, lenses or what’s available in store?</p>
        <Link className="footer-newsletter-link" href="/contact">
          Contact our team <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="footer-directory">
        <div className="footer-column">
          <h2>Customer care</h2>
          <Link href="/contact">Contact us</Link>
          <a href={`tel:${site.telephone}`}>Call now: {site.phone}</a>
          <Link href="/eye-care">Eye care guidance</Link>
          <a href={site.maps} target="_blank" rel="noreferrer">
            Find our store <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="footer-column">
          <h2>Our company</h2>
          <Link href="/about">Our story</Link>
          <Link href="/brands">Our brands</Link>
          <Link href="/technology">Our technology</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/gallery">Gallery</Link>
        </div>

        <div className="footer-column">
          <h2>Legal area</h2>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/contact">Privacy enquiries</Link>
        </div>

        <div className="footer-column footer-connect">
          <h2>Connect with us</h2>
          <div className="footer-contact-links">
            <a href={whatsapp()} aria-label="Message Nettur Opticals on WhatsApp">
              <MessageCircle aria-hidden="true" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email Nettur Opticals">
              <Mail aria-hidden="true" />
            </a>
            <a href={`tel:${site.telephone}`} aria-label={`Call ${site.phone}`}>
              <Phone aria-hidden="true" />
            </a>
            <a href={site.maps} target="_blank" rel="noreferrer" aria-label="Get directions to Nettur Opticals">
              <MapPin aria-hidden="true" />
            </a>
          </div>
          <p>{site.address}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>SHOP IN INDIA</span>
        <span>Thalassery, Kerala</span>
        <span>© {new Date().getFullYear()} Nettur Opticals</span>
      </div>
    </footer>
  );
}
