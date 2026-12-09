"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useRef, useState } from "react";
import { Photo } from "@/components/shared/ui";
import { useCart } from "@/components/cart/cart-context";
import type { Product, ProductColorVariant } from "@/data/products";

const DEFAULT_VARIANTS = (product: Product): ProductColorVariant[] => [
  {
    name: product.colourShown || "Original",
    image: product.image,
    hoverImage: product.hoverImage,
    filter: "none",
  },
  {
    name: "Charcoal",
    image: product.image,
    hoverImage: product.hoverImage,
    filter: "grayscale(0.9) contrast(1.08) brightness(0.82)",
  },
  {
    name: "Warm Tortoise",
    image: product.image,
    hoverImage: product.hoverImage,
    filter: "sepia(0.45) saturate(1.25) brightness(0.92)",
  },
  {
    name: "Slate Blue",
    image: product.image,
    hoverImage: product.hoverImage,
    filter: "hue-rotate(190deg) saturate(0.85) brightness(0.95)",
  },
  {
    name: "Olive Gold",
    image: product.image,
    hoverImage: product.hoverImage,
    filter: "hue-rotate(35deg) saturate(1.1) brightness(0.96)",
  },
];

export default function ProductCard({ product }: { product: Product }) {
  const isContactLens = product.category === "contact-lenses";
  const productHref = isContactLens
    ? `/contact?product=${encodeURIComponent(product.slug)}`
    : `/products/${product.slug}`;
  const variants =
    product.colors && product.colors.length > 0
      ? product.colors
      : DEFAULT_VARIANTS(product);

  const [activeColor, setActiveColor] = useState(0);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const { isWishlisted, toggleWishlist } = useCart();
  const saved = isWishlisted(product.slug);

  const currentVariant = variants[activeColor] ?? variants[0];
  const alternateImage = currentVariant.hoverImage ?? product.hoverImage;
  const hasSeparateHoverImage =
    Boolean(alternateImage) && alternateImage !== currentVariant.image;

  const selectColor = (index: number) => {
    const bounded = (index + variants.length) % variants.length;
    setActiveColor(bounded);
    const track = trackRef.current;
    const target = track?.children[bounded] as HTMLElement | undefined;
    target?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  };

  return (
    <article className="product-card">
      <div
        className="product-card-visual"
        onMouseEnter={() => setIsImageHovered(true)}
        onMouseLeave={() => setIsImageHovered(false)}
      >
        <Link
          href={productHref}
          className={`product-card-image ${
            isImageHovered && !isContactLens ? "is-hovered" : ""
          }`}
          aria-label={isContactLens ? `Ask about ${product.name}` : `View ${product.name}`}
        >
          <span
            className="product-card-image-layer is-primary"
            style={{ filter: currentVariant.filter ?? "none" }}
          >
            <Photo
              src={currentVariant.image}
              alt={product.alt}
              sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="product-card-photo"
            />
          </span>
          <span
            className={`product-card-image-layer is-alternate ${
              isImageHovered && !isContactLens ? "is-visible" : ""
            }`}
            style={{ filter: currentVariant.filter ?? "none" }}
            aria-hidden="true"
          >
            <Photo
              src={
                hasSeparateHoverImage ? alternateImage! : currentVariant.image
              }
              alt=""
              sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className={`product-card-photo ${
                hasSeparateHoverImage ? "" : "is-alt-angle"
              }`}
            />
          </span>
        </Link>

        <button
          className={`product-card-favorite ${saved ? "is-saved" : ""}`}
          type="button"
          aria-label={saved ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={saved}
          onClick={() =>
            toggleWishlist({
              slug: product.slug,
              name: product.name,
              image: currentVariant.image,
              price: product.price,
              silhouette: product.silhouette,
            })
          }
        >
          <Heart
            size={20}
            strokeWidth={1.75}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="product-card-copy">
        <div className="product-card-header">
          <h3>
            <Link href={productHref}>{product.name}</Link>
          </h3>
          {!isContactLens && (
            <p className="product-card-count">
              {activeColor + 1} / {variants.length} Colors
            </p>
          )}
        </div>
        <p className="product-card-price">{product.price}</p>
      </div>

      {!isContactLens && <div
        className="product-card-colors-bar"
        role="group"
        aria-label={`${product.name} colour variants`}
      >
        <button
          type="button"
          className="product-card-colors-nav"
          aria-label="Previous colour"
          onClick={() => selectColor(activeColor - 1)}
        >
          <ChevronLeft size={14} strokeWidth={2.2} />
        </button>

        <div className="product-card-colors-track" ref={trackRef}>
          {variants.map((variant, index) => (
            <button
              key={`${variant.name}-${index}`}
              type="button"
              className={`product-card-color-thumb ${
                activeColor === index ? "is-active" : ""
              }`}
              aria-label={`Preview ${variant.name}`}
              aria-pressed={activeColor === index}
              onMouseEnter={() => setActiveColor(index)}
              onFocus={() => setActiveColor(index)}
              onClick={() => setActiveColor(index)}
            >
              <span
                className="product-card-color-thumb-inner"
                style={{ filter: variant.filter ?? "none" }}
              >
                <Photo src={variant.image} alt="" sizes="56px" />
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="product-card-colors-nav"
          aria-label="Next colour"
          onClick={() => selectColor(activeColor + 1)}
        >
          <ChevronRight size={14} strokeWidth={2.2} />
        </button>
      </div>}
    </article>
  );
}
