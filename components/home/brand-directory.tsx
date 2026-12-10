import Image from "next/image";
import { whatsapp } from "@/data/site";

const brands = [
  {
    name: "Oakley Meta",
    image: "/images/brands/house-oakley.jpeg",
    alt: "Man wearing performance sunglasses outdoors",
    position: "center 35%",
    logos: [
      { src: "/images/brands/oakley.svg" },
      { src: "/images/meta-logo-white.png", white: true },
    ],
  },
  {
    name: "Emporio Armani",
    image: "/images/brands/house-armani.png",
    alt: "Close-up portrait wearing refined optical frames",
    position: "center 42%",
    logos: [{ src: "/images/brands/emporio-armani.svg" }],
  },
  {
    name: "Fastrack",
    image: "/images/brands/house-fastrack.png",
    alt: "Bold black sunglasses in a studio setting",
    position: "center",
    logos: [{ src: "/images/brands/fastrack-wordmark.svg" }],
  },
  {
    name: "Ray-Ban Meta",
    image: "/images/brands/house-rayban.png",
    alt: "Ray-Ban Meta smart eyewear campaign",
    position: "center",
    logos: [
      { src: "/images/rayban-logo-white.png", white: true },
      { src: "/images/meta-logo-white.png", white: true },
    ],
  },
  {
    name: "Esprit",
    image: "/images/brands/house-esprit.png",
    alt: "Editorial portrait featuring contemporary eyeglasses",
    position: "center 42%",
    logos: [{ src: "/images/brands/esprit.svg" }],
  },
  {
    name: "Police",
    image: "/images/brands/house-police.jpeg",
    alt: "Man wearing dark sunglasses in a city setting",
    position: "center 38%",
    logos: [{ src: "/images/brands/police.svg" }],
  },
];

export default function BrandDirectory() {
  return (
    <section className="brand-directory" aria-labelledby="brand-directory-title">
      <div className="brand-directory-heading">
        <p className="brand-directory-eyebrow">THE DIRECTORY</p>
        <h2 id="brand-directory-title">Brands at Nettur</h2>
      </div>
      <div className="brand-directory-grid">
        <div className="brand-directory-track">
          {[...brands, ...brands].map((brand, index) => (
            <a
              className={`brand-directory-card brand-directory-card--${brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              href={whatsapp(`availability of ${brand.name} eyewear`)}
              key={`${brand.name}-${index}`}
              aria-label={`Explore ${brand.name} eyewear`}
              target="_blank"
              rel="noreferrer"
              aria-hidden={index >= brands.length ? true : undefined}
              tabIndex={index >= brands.length ? -1 : undefined}
            >
              <Image
                src={brand.image}
                alt={brand.alt}
                fill
                sizes="(max-width: 767px) 82vw, (max-width: 1100px) 31vw, 30vw"
                style={{ objectPosition: brand.position }}
              />
              <span className="brand-directory-shade" aria-hidden="true" />
              <span className="brand-directory-logos" aria-hidden="true">
                {brand.logos.map((logo, logoIndex) => (
                  <Image
                    className={`brand-directory-logo${logo.white ? " is-white" : ""}`}
                    src={logo.src}
                    alt=""
                    width={320}
                    height={120}
                    key={`${logo.src}-${logoIndex}`}
                  />
                ))}
              </span>
              <span className="brand-directory-cta" aria-hidden="true">
                Explore <span>→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
