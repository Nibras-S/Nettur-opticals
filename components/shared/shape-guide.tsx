import { frameShapes } from "@/data/discovery";
import { whatsapp } from "@/data/site";
import { Eyebrow } from "./ui";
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
            Ask us about styles available in store.
          </p>
        </div>
        <div className="shape-grid">
          {frameShapes.map((shape) => (
            <a
              className="shape-card"
              key={shape.name}
              href={whatsapp(
                `${shape.name.toLowerCase()} eyeglass frames and current availability`,
              )}
              target="_blank"
              rel="noreferrer"
              aria-label={`Enquire about ${shape.name.toLowerCase()} frames`}
            >
              <div className="shape-drawing">
                <svg viewBox="0 0 200 115" fill="none" aria-hidden="true">
                  <g
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    <path d={shape.path} transform="translate(12 0)" />
                    <path
                      d={shape.path}
                      transform="translate(188 0) scale(-1 1)"
                    />
                    <path d="M86 49 Q100 39 114 49 M34 46 L23 44 M166 46 L177 44" />
                    {shape.name === "Aviator" && (
                      <path d="M85 36 Q100 32 115 36" />
                    )}
                  </g>
                </svg>
              </div>
              <h3>{shape.name}</h3>
              <span>{shape.detail}</span>
              <span className="shape-enquire">Enquire about this shape</span>
            </a>
          ))}
        </div>
        <p className="shape-note">
          Illustrated silhouettes for inspiration. Availability and suitability
          can be confirmed with our team.
        </p>
      </div>
    </section>
  );
}
