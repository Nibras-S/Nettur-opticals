"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Glasses,
  Heart,
  Image as ImageIcon,
  MapPin,
  Rotate3d,
  ScanFace,
  ShoppingBag,
  X,
} from "lucide-react";
import { parseInr, useCart } from "@/components/cart/cart-context";
import LensDrawer from "@/components/products/lens-drawer";
import VirtualTryOnDialog from "@/components/products/virtual-try-on-dialog";
import { type Product, type ProductColorVariant } from "@/data/products";
import { whatsapp } from "@/data/site";

export default function ProductDetailView({ product }: { product: Product }) {
  const variants: ProductColorVariant[] =
    product.colors && product.colors.length > 0
      ? product.colors
      : [
          {
            name: product.colourShown,
            image: product.image,
            hoverImage: product.hoverImage,
          },
        ];

  const [activeColor, setActiveColor] = useState(0);
  const [showAltAngle, setShowAltAngle] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const [lensDrawerOpen, setLensDrawerOpen] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [tryOnInitialMode, setTryOnInitialMode] = useState<"2d" | "3d" | "360">("3d");
  const modalRef = useRef<HTMLDialogElement>(null);
  const { addItem, openCart, isWishlisted, toggleWishlist } = useCart();
  const saved = isWishlisted(product.slug);

  const currentVariant = variants[activeColor] ?? variants[0];
  const alternateImage =
    currentVariant.hoverImage ?? product.hoverImage ?? currentVariant.image;
  const displayedImage = showAltAngle ? alternateImage : currentVariant.image;
  const galleryImages = (() => {
    const seen = new Set<string>();
    const list: Array<{ src: string; label: string; filter?: string }> = [];
    const push = (src: string | undefined, label: string, filter?: string) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      list.push({ src, label, filter });
    };
    push(currentVariant.image, `${currentVariant.name} · Main view`, currentVariant.filter);
    push(currentVariant.hoverImage, `${currentVariant.name} · Front view`, currentVariant.filter);
    variants.forEach((v) => {
      push(v.image, `${v.name} · Main view`, v.filter);
      push(v.hoverImage, `${v.name} · Front view`, v.filter);
    });
    return list;
  })();
  const activeZoomSlide = galleryImages[zoomIndex] ?? galleryImages[0];
  const openZoom = () => {
    const idx = galleryImages.findIndex((item) => item.src === displayedImage);
    setZoomIndex(idx >= 0 ? idx : 0);
    setZoomOpen(true);
  };
  const stepZoom = (delta: number) => {
    if (galleryImages.length <= 1) return;
    setZoomIndex((prev) => (prev + delta + galleryImages.length) % galleryImages.length);
  };
  const tryOnChoices = variants.flatMap((variant, index) => {
    const image = variant.tryOnImage ?? (index === 0 ? product.tryOnImage : undefined);
    return image ? [{ index, name: variant.name, image }] : [];
  });
  const tryOnImage = tryOnChoices.find((choice) => choice.index === activeColor)?.image;

  useEffect(() => {
    if (!zoomOpen) return;
    modalRef.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") stepZoom(-1);
      if (event.key === "ArrowRight") stepZoom(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomOpen, galleryImages.length]);

  const closeZoom = () => {
    modalRef.current?.close();
    setZoomOpen(false);
  };

  return (
    <section className="pdp-section">
      <div className="wrap pdp-grid">
        <div className="pdp-stage-col">
          <div className="pdp-stage-card">
            <button
              type="button"
              className="pdp-stage-image"
              onClick={openZoom}
              aria-label={`Enlarge ${product.name}`}
            >
              <span
                className={`pdp-stage-img-wrap ${
                  showAltAngle && alternateImage === currentVariant.image
                    ? "is-alt-angle"
                    : ""
                }`}
                style={{ filter: currentVariant.filter ?? "none" }}
              >
                <Image
                  src={displayedImage}
                  alt={`${product.alt} (${currentVariant.name})`}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 56vw"
                />
              </span>
            </button>

            <div className="pdp-stage-controls" role="group" aria-label="Image controls">
              <button
                type="button"
                className="pdp-stage-btn"
                onClick={openZoom}
              >
                <ImageIcon size={17} strokeWidth={1.6} />
                <span>Photos</span>
              </button>
              <button
                type="button"
                className={`pdp-stage-btn ${!tryOnImage && showAltAngle ? "is-active" : ""}`}
                aria-pressed={!tryOnImage ? showAltAngle : undefined}
                onClick={() => {
                  if (tryOnImage) {
                    setTryOnInitialMode("360");
                    setTryOnOpen(true);
                  } else {
                    setShowAltAngle((prev) => !prev);
                  }
                }}
              >
                <Rotate3d size={17} strokeWidth={1.6} />
                <span>360° view</span>
              </button>
              {tryOnImage && (
                <button
                  type="button"
                  className="pdp-stage-btn pdp-tryon-trigger"
                  onClick={() => {
                    setTryOnInitialMode("3d");
                    setTryOnOpen(true);
                  }}
                >
                  <ScanFace size={17} strokeWidth={1.6} />
                  <span>AR Try On</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="pdp-info-col">
          <div className="pdp-title-row">
            <h1>{product.name}</h1>
            <button
              type="button"
              className={`pdp-fav-btn ${saved ? "is-saved" : ""}`}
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
                size={21}
                strokeWidth={1.5}
                fill={saved ? "currentColor" : "none"}
              />
            </button>
          </div>

          <p className="pdp-meta-line">
            {currentVariant.name} · FULL RIM {product.silhouette.toUpperCase()}
          </p>

          <div className="pdp-price-block">
            <span className="pdp-price-main">{product.price}</span>
            <p className="pdp-price-sub">
              PRESCRIPTION &amp; BLU-SCREEN LENSES AVAILABLE
            </p>
          </div>

          <div className="pdp-color-block">
            <p className="pdp-color-label">
              Color <strong>{currentVariant.name}</strong>
            </p>
            <div className="pdp-swatch-row" role="group" aria-label="Select frame colour">
              {variants.map((variant, index) => (
                <button
                  key={`${variant.name}-${index}`}
                  type="button"
                  className={`pdp-swatch-item ${
                    activeColor === index ? "is-active" : ""
                  }`}
                  aria-label={`Select colour ${variant.name}`}
                  aria-pressed={activeColor === index}
                  onClick={() => {
                    setActiveColor(index);
                    setShowAltAngle(false);
                  }}
                >
                  <span
                    className="pdp-swatch-thumb"
                    style={{ filter: variant.filter ?? "none" }}
                  >
                    <Image src={variant.image} alt="" fill sizes="80px" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-size-row">
            <div className="pdp-size-tab">
              <span>Frame Size</span>
              <span className="pdp-size-bar" aria-hidden="true" />
            </div>
            <button
              type="button"
              className="pdp-size-guide-btn"
              aria-expanded={showSizeGuide}
              onClick={() => setShowSizeGuide((prev) => !prev)}
            >
              <span>SIZE GUIDE</span>
              <ArrowRight size={14} strokeWidth={1.6} />
            </button>
          </div>

          {showSizeGuide && (
            <div className="pdp-size-guide-box">
              <p>
                Frame width, bridge fit and temple length all affect comfort.
                Bring a pair you already love or visit our Thalassery store so
                our opticians can help you compare and confirm your fit.
              </p>
            </div>
          )}

          <div className="pdp-trust-strip">
            <div className="pdp-trust-item">
              <Glasses size={20} strokeWidth={1.35} />
              <span>Personal guidance</span>
            </div>
            <div className="pdp-trust-item">
              <CheckCircle2 size={20} strokeWidth={1.35} />
              <span>Authentic frames</span>
            </div>
            <div className="pdp-trust-item">
              <MapPin size={20} strokeWidth={1.35} />
              <span>Try in store</span>
            </div>
          </div>

          <div className="pdp-cta-stack">
            <button
              type="button"
              className="pdp-select-cta"
              onClick={() => setLensDrawerOpen(true)}
            >
              SELECT LENSES
            </button>
            <button
              type="button"
              className="pdp-add-cart-cta"
              onClick={() => {
                addItem({
                  slug: product.slug,
                  name: product.name,
                  image: currentVariant.image,
                  colorName: currentVariant.name,
                  silhouette: product.silhouette,
                  basePrice: parseInr(product.price),
                  lensPrice: 0,
                  powerType: "Frame Only",
                  lensPackage: "Standard Frame",
                });
                openCart();
              }}
            >
              <ShoppingBag size={16} strokeWidth={1.8} />
              <span>ADD TO CART</span>
            </button>
          </div>

          <p className="pdp-description-copy">{product.description}</p>

          <div className="pdp-extra-links">
            <Link href="/contact" className="underlined">
              Store details &amp; directions
            </Link>
            <a
              href={whatsapp(`lens options for ${product.name} (${currentVariant.name})`)}
              target="_blank"
              rel="noreferrer"
              className="underlined"
            >
              Ask about lens options
            </a>
          </div>
        </div>
      </div>

      <LensDrawer
        open={lensDrawerOpen}
        onClose={() => setLensDrawerOpen(false)}
        product={product}
        colorName={currentVariant.name}
        image={currentVariant.image}
        onAddedToCart={openCart}
      />

      {tryOnImage && (
        <VirtualTryOnDialog
          open={tryOnOpen}
          title={product.name}
          price={product.price}
          image={tryOnImage}
          model3d={currentVariant.model3d ?? product.model3d}
          initialMode={tryOnInitialMode}
          choices={tryOnChoices}
          selectedIndex={activeColor}
          onSelect={setActiveColor}
          onClose={() => setTryOnOpen(false)}
        />
      )}

      <dialog
        ref={modalRef}
        className="product-zoom-dialog"
        aria-label={`${product.name} enlarged image`}
        onCancel={(e) => {
          e.preventDefault();
          closeZoom();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            closeZoom();
          }
        }}
      >
        <div className="product-zoom-top">
          <span>
            {product.name} · {activeZoomSlide?.label ?? currentVariant.name}
            {galleryImages.length > 1 ? ` (${zoomIndex + 1}/${galleryImages.length})` : ""}
          </span>
          <button
            className="icon-button"
            onClick={closeZoom}
            aria-label="Close enlarged image"
            autoFocus
          >
            <X size={20} />
          </button>
        </div>
        <div
          className="product-zoom-stage"
          onTouchStart={(event) => {
            touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const startX = touchStartXRef.current;
            const endX = event.changedTouches[0]?.clientX ?? null;
            touchStartXRef.current = null;
            if (startX === null || endX === null) return;
            const delta = endX - startX;
            if (Math.abs(delta) > 40) {
              stepZoom(delta < 0 ? 1 : -1);
            }
          }}
        >
          {galleryImages.length > 1 && (
            <button
              type="button"
              className="product-zoom-nav is-prev"
              aria-label="Previous photo"
              onClick={() => stepZoom(-1)}
            >
              <ChevronLeft size={22} />
            </button>
          )}
          <div className="product-zoom-image" style={{ filter: activeZoomSlide?.filter ?? "none" }}>
            <Image
              src={activeZoomSlide?.src ?? displayedImage}
              alt={`${product.alt} (${activeZoomSlide?.label ?? currentVariant.name})`}
              fill
              sizes="95vw"
            />
          </div>
          {galleryImages.length > 1 && (
            <button
              type="button"
              className="product-zoom-nav is-next"
              aria-label="Next photo"
              onClick={() => stepZoom(1)}
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
        {galleryImages.length > 1 && (
          <>
            <div className="product-zoom-dots" role="tablist" aria-label="Photo slides">
              {galleryImages.map((item, index) => (
                <button
                  key={`${item.src}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={index === zoomIndex}
                  aria-label={`View photo ${index + 1}`}
                  className={index === zoomIndex ? "is-active" : ""}
                  onClick={() => setZoomIndex(index)}
                />
              ))}
            </div>
            <div className="product-zoom-thumbs">
              {galleryImages.map((item, index) => (
                <button
                  key={`${item.src}-thumb-${index}`}
                  type="button"
                  aria-label={`Select photo ${index + 1}`}
                  className={index === zoomIndex ? "is-active" : ""}
                  onClick={() => setZoomIndex(index)}
                >
                  <Image src={item.src} alt="" width={64} height={44} style={{ objectFit: "contain", filter: item.filter ?? "none" }} />
                </button>
              ))}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
