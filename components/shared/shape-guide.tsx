import { frameShapes } from "@/data/discovery";
import Link from "next/link";
import { Eyebrow, Photo } from "./ui";
export default function ShapeGuide() {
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
          <p>
            Start with a little inspiration.
            <br />
            Explore the styles, then take a closer look.
          </p>
        </div>
        <div className="shape-grid">
          {frameShapes.map((shape) => (
            <Link
              className="shape-card"
              key={shape.name}
              href={`/products?shape=${encodeURIComponent(shape.name.toLowerCase())}`}
              aria-label={`Explore ${shape.name.toLowerCase()} styles`}
            >
              <Photo
                src={shape.image}
                alt={`${shape.name} eyeglasses — illustrative sample style`}
                className="shape-photo"
                sizes="(max-width: 767px) 45vw, (max-width: 1100px) 30vw, 17vw"
              />
              <h3>{shape.name}</h3>
              <span>{shape.detail}</span>
              <span className="shape-browse">Explore styles</span>
            </Link>
          ))}
        </div>
        <p className="shape-note">
          Sample styles for inspiration. Availability and suitability can be
          confirmed with our team.
        </p>
      </div>
    </section>
  );
}
