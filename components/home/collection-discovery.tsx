import Image from "next/image";
import Link from "next/link";

const featuredCollections = [
  {
    title: "Gifts for her",
    href: "/collections/eyeglasses",
    image: "/images/collection-eyeglasses.webp",
    alt: "Woman wearing warm-toned optical frames",
  },
  {
    title: "Gifts for him",
    href: "/collections/sunglasses",
    image: "/images/collection-sunglasses.webp",
    alt: "Man wearing dark sunglasses",
  },
  {
    title: "Gifts for kids",
    href: "/collections/eyeglasses",
    image: "/images/collection-kids.webp",
    alt: "Smiling child wearing blue eyeglass frames",
  },
];

export default function CollectionDiscovery() {
  return (
    <section className="collection-discovery" aria-label="Explore eyewear">
      {featuredCollections.map((collection) => (
        <Link
          className={`collection-discovery-card ${collection.title === "Gifts for kids" ? "collection-discovery-card--kids" : ""}`}
          href={collection.href}
          key={collection.title}
        >
          <Image
            src={collection.image}
            alt={collection.alt}
            fill
            sizes="(max-width: 767px) 100vw, 33vw"
          />
          <span className="collection-discovery-shade" aria-hidden="true" />
          <span className="collection-discovery-title">
            {collection.title}
          </span>
        </Link>
      ))}
    </section>
  );
}
