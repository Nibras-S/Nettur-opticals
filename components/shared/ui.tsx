import Link from "next/link";
import Image from "next/image";
import { MessageCircle, MapPin } from "lucide-react";
import { site, whatsapp, timeline } from "@/data/site";
export function Button({
  href,
  children,
  outline = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
  className?: string;
}) {
  return (
    <Link
      className={`button ${outline ? "button-outline" : ""} ${className}`}
      href={href}
    >
      {children}
    </Link>
  );
}
export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow ${light ? "light" : ""}`}>
      <span />
      {children}
    </p>
  );
}
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
    </div>
  );
}
export function PageHero({
  label,
  title,
  description,
  image,
  alt,
}: {
  label: string;
  title: string;
  description: string;
  image?: string;
  alt?: string;
}) {
  return (
    <section className={`page-hero wrap ${image ? "with-image" : ""}`}>
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </div>
      {image && (
        <Photo
          src={image}
          alt={alt || ""}
          priority
          className="page-hero-photo"
        />
      )}
    </section>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  return (
    <nav className="breadcrumbs wrap" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((x, i) => (
        <span key={x.name}>
          <span aria-hidden="true">/</span>
          {x.href ? (
            <Link href={x.href}>{x.name}</Link>
          ) : (
            <span aria-current={i === items.length - 1 ? "page" : undefined}>
              {x.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function VisitCTA() {
  return (
    <section className="visit-section">
      <div className="wrap visit-inner">
        <div>
          <Eyebrow light>COME SAY HELLO</Eyebrow>
          <h2>
            Your next step towards
            <br />
            <em>better vision.</em>
          </h2>
          <p>Find a fresh perspective at Nettur Opticals, Thalassery.</p>
          <div className="button-row">
            <Button href="/contact">Visit our store</Button>
            <a
              className="text-link"
              href={whatsapp()}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Let’s talk on WhatsApp
            </a>
          </div>
        </div>
        <div className="visit-address">
          <MapPin size={28} />
          <p className="eyebrow">FIND US IN THALASSERY</p>
          <p>{site.address}</p>
          <a
            href={site.maps}
            target="_blank"
            rel="noreferrer"
            className="underlined"
          >
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
export function Timeline() {
  return (
    <div className="timeline">
      {timeline.map(([label, title, copy]) => (
        <article key={label}>
          <p className="eyebrow">{label}</p>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  );
}
export function ImageNote() {
  return (
    <p className="image-note">
      Photography is illustrative and does not depict Nettur Opticals’ premises,
      team or current stock.
    </p>
  );
}
