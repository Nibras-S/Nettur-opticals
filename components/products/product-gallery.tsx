"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import type { Product } from "@/data/products";
const views = ["Full view", "Frame detail"];
export default function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    modal.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  function close() {
    modal.current?.close();
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div className="product-gallery">
      <button
        ref={trigger}
        type="button"
        className={`product-main-image ${active === 1 ? "detail-view" : ""}`}
        aria-label={`Enlarge ${product.name}: ${views[active].toLowerCase()}`}
        onClick={() => setOpen(true)}
      >
        <Image
          src={product.image}
          alt={`${product.alt}${active === 1 ? " — cropped detail" : ""}`}
          fill
          priority
          sizes="(max-width: 767px) 100vw, 55vw"
        />
        <span className="sample-badge">Sample style</span>
        <span className="product-expand">
          <Expand size={18} /> Enlarge
        </span>
      </button>
      <div className="product-thumbnails" aria-label="Product image views">
        {views.map((view, i) => (
          <button
            className={`product-thumbnail ${i === 1 ? "detail-view" : ""}`}
            key={view}
            aria-pressed={active === i}
            aria-label={`Show ${view.toLowerCase()}`}
            onClick={() => setActive(i)}
          >
            <span>
              <Image src={product.image} alt="" fill sizes="110px" />
            </span>
            <span>{view}</span>
          </button>
        ))}
      </div>
      <p className="product-gallery-note">
        Illustrative sample imagery for style inspiration. Detail view is a crop
        of the same image.
      </p>
      <dialog
        ref={modal}
        className="product-zoom-dialog"
        aria-label={`${product.name} enlarged image`}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              close();
          }
        }}
      >
        <div className="product-zoom-top">
          <span>{product.name} · Sample style</span>
          <button
            className="icon-button"
            onClick={close}
            aria-label="Close enlarged image"
            autoFocus
          >
            <X size={20} />
          </button>
        </div>
        <div
          className={`product-zoom-image ${active === 1 ? "detail-view" : ""}`}
        >
          <Image src={product.image} alt={product.alt} fill sizes="95vw" />
        </div>
        <p>Illustrative sample imagery · {views[active]}</p>
      </dialog>
    </div>
  );
}
