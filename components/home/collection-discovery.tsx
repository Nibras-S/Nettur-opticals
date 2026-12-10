import Image from "next/image";
import Link from "next/link";

const featuredCollections = [
  {
    title: "Gifts for her",
    href: "/collections/eyeglasses?audience=women",
    image: "/images/gift-for-her.png",
    alt: "Woman wearing eyeglasses in a warm editorial portrait",
  },
  {
    title: "Gifts for him",
    href: "/collections/sunglasses?audience=men",
    image: "/images/gift-for-him.png",
    alt: "Man wearing sunglasses in a cool-toned editorial portrait",
  },
  {
    title: "Gifts for kids",
    href: "/collections/eyeglasses?audience=kids",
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
