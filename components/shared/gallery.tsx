"use client";
import { useRef, useState, useEffect } from "react";
import { X, Expand } from "lucide-react";
import { gallery, galleryCategories } from "@/data/site";
import { Photo } from "./ui";
export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const filtered =
    filter === "All" ? gallery : gallery.filter((x) => x.category === filter);
  const close = () => {
    dialog.current?.close();
    setSelected(null);
    trigger.current?.focus();
  };
  useEffect(() => {
    if (selected === null) return;
    dialog.current?.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [selected]);
  const active = selected === null ? null : filtered[selected];
  return (
    <>
      <div className="gallery-filters" aria-label="Filter gallery">
        {galleryCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {filtered.map((item, i) => (
          <button
            className="gallery-item"
            key={item.src}
            aria-label={`View ${item.title}`}
            onClick={(e) => {
              trigger.current = e.currentTarget;
              setSelected(i);
            }}
          >
            <Photo
              src={item.src}
              alt={item.alt}
              sizes="(max-width: 767px) 50vw, 33vw"
            />
            <span className="zoom-icon" aria-hidden="true">
              <Expand size={16} />
            </span>
            <span>{item.title}</span>
            <small>{item.category} · Illustrative photography</small>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Eyewear image viewer"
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
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            setSelected(((selected ?? 0) + 1) % filtered.length);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            setSelected(
              ((selected ?? 0) - 1 + filtered.length) % filtered.length,
            );
          }
        }}
      >
        {active && (
          <>
            <div className="lightbox-top">
              <span>{active.title}</span>
              <button
                autoFocus
                className="icon-button"
                onClick={close}
                aria-label="Close image viewer"
              >
                <X size={20} />
              </button>
            </div>
            <Photo src={active.src} alt={active.alt} sizes="90vw" />
            <div className="lightbox-bottom">
              <p>
                {(selected ?? 0) + 1} / {filtered.length}
                <br />
                Illustrative stock photography
              </p>
              <div className="lightbox-controls">
                <button
                  className="button button-outline"
                  onClick={() =>
                    setSelected(
                      ((selected ?? 0) - 1 + filtered.length) % filtered.length,
                    )
                  }
                >
                  Previous
                </button>
                <button
                  className="button"
                  onClick={() =>
                    setSelected(((selected ?? 0) + 1) % filtered.length)
                  }
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
