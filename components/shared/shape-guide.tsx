"use client";
import { useState } from "react";
import { frameShapes } from "@/data/discovery";
import { products } from "@/data/products";
import Link from "next/link";
import { Eyebrow, Photo } from "./ui";
export default function ShapeGuide() {
  const [category, setCategory] = useState<"eyeglasses" | "sunglasses">(
    "eyeglasses",
  );
  const shapes =
    category === "eyeglasses"
      ? frameShapes.map((shape) => ({
          name: shape.name,
          image: shape.image,
          alt: `${shape.name} eyeglasses — illustrative sample style`,
        }))
      : products
          .filter((product) => product.category === "sunglasses")
          .map((product) => ({
            name: product.silhouette,
            image: product.image,
            alt: product.alt,
          }));
  return (
    <section className="section shape-section">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <Eyebrow>A SILHOUETTE THAT SPEAKS TO YOU</Eyebrow>
            <h2 className="editorial-title">
              Find your <em>shape.</em>
            </h2>
          </div>
        </div>
        <div className="shape-tabs" role="tablist" aria-label="Frame type">
          {([
            ["eyeglasses", "Eyeglasses"],
            ["sunglasses", "Sunglasses"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              id={`shape-tab-${value}`}
              type="button"
              role="tab"
              aria-selected={category === value}
              aria-controls="shape-panel"
              tabIndex={category === value ? 0 : -1}
              onClick={() => setCategory(value)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const next = value === "eyeglasses" ? "sunglasses" : "eyeglasses";
                  setCategory(next);
                  document.getElementById(`shape-tab-${next}`)?.focus();
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          className="shape-grid"
          id="shape-panel"
          role="tabpanel"
          aria-labelledby={`shape-tab-${category}`}
        >
          {shapes.map((shape) => (
            <Link
              className="shape-card"
              key={`${shape.name}-${shape.image}`}
              href={`/products?shape=${encodeURIComponent(shape.name.toLowerCase())}`}
              aria-label={`Explore ${category} ${shape.name.toLowerCase()} styles`}
            >
              <Photo
                src={shape.image}
                alt={shape.alt}
                className="shape-photo"
                sizes="(max-width: 767px) 45vw, (max-width: 1100px) 30vw, 17vw"
              />
              <h3>{shape.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
