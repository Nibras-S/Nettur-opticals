"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const brands = [
  {
    name: "Oakley Meta",
    filter: "oakley-meta",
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
    filter: "emporio-armani",
    image: "/images/brands/house-armani.png",
    alt: "Close-up portrait wearing refined optical frames",
    position: "center 42%",
    logos: [{ src: "/images/brands/emporio-armani.svg" }],
  },
  {
    name: "Fastrack",
    filter: "fastrack",
    image: "/images/brands/house-fastrack.png",
    alt: "Bold black sunglasses in a studio setting",
    position: "center",
    logos: [{ src: "/images/brands/fastrack-wordmark.svg" }],
  },
  {
    name: "Ray-Ban Meta",
    filter: "ray-ban-meta",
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
    filter: "esprit",
    image: "/images/brands/house-esprit.png",
    alt: "Editorial portrait featuring contemporary eyeglasses",
    position: "center 42%",
    logos: [{ src: "/images/brands/esprit.svg" }],
  },
  {
    name: "Police",
    filter: "police",
    image: "/images/brands/house-police.jpeg",
    alt: "Man wearing dark sunglasses in a city setting",
    position: "center 38%",
    logos: [{ src: "/images/brands/police.svg" }],
  },
];

export default function BrandDirectory() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const suppressCardClickUntil = useRef(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mobile.matches || reducedMotion.matches) return;

    const track = scroller.querySelector<HTMLElement>(".brand-directory-track");
    if (!track) return;

    let frame = 0;
    let previousTime = 0;
    let pausedUntil = 0;
    let pointerStartX: number | null = null;
    const pause = () => {
      pausedUntil = Number.POSITIVE_INFINITY;
    };
    const resume = () => {
      pausedUntil = performance.now() + 1400;
    };
    const startPointer = (event: PointerEvent) => {
      pointerStartX = event.clientX;
      pause();
    };
    const movePointer = (event: PointerEvent) => {
      if (pointerStartX !== null && Math.abs(event.clientX - pointerStartX) > 8) {
        suppressCardClickUntil.current = performance.now() + 500;
        pointerStartX = null;
      }
    };
    const finishPointer = () => {
      pointerStartX = null;
      resume();
    };
    const normalizeScrollPosition = () => {
      const firstCard = track.children[0] as HTMLElement | undefined;
      const firstDuplicate = track.children[brands.length] as HTMLElement | undefined;
      if (!firstCard || !firstDuplicate) return;

      const loopWidth = firstDuplicate.offsetLeft - firstCard.offsetLeft;
      if (loopWidth > 0 && scroller.scrollLeft >= loopWidth) {
        scroller.scrollLeft -= loopWidth;
      }
    };

    const tick = (time: number) => {
      if (previousTime && time > pausedUntil) {
        scroller.scrollLeft += (time - previousTime) * 0.06;
        normalizeScrollPosition();
      }
      previousTime = time;
      frame = window.requestAnimationFrame(tick);
    };

    scroller.addEventListener("pointerdown", startPointer);
    scroller.addEventListener("pointermove", movePointer);
    scroller.addEventListener("focusin", pause);
    scroller.addEventListener("scroll", normalizeScrollPosition, { passive: true });
    window.addEventListener("pointerup", finishPointer);
    window.addEventListener("pointercancel", finishPointer);
    scroller.addEventListener("focusout", resume);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      scroller.removeEventListener("pointerdown", startPointer);
      scroller.removeEventListener("pointermove", movePointer);
      scroller.removeEventListener("focusin", pause);
      scroller.removeEventListener("scroll", normalizeScrollPosition);
      window.removeEventListener("pointerup", finishPointer);
      window.removeEventListener("pointercancel", finishPointer);
      scroller.removeEventListener("focusout", resume);
    };
  }, []);

  return (
    <section className="brand-directory" aria-labelledby="brand-directory-title">
      <div className="brand-directory-heading">
        <p className="brand-directory-eyebrow">THE DIRECTORY</p>
        <h2 id="brand-directory-title">Brands at Nettur</h2>
      </div>
      <div
        className="brand-directory-grid"
        ref={scrollerRef}
        onClickCapture={(event) => {
          if (performance.now() < suppressCardClickUntil.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <div className="brand-directory-track">
          {[...brands, ...brands].map((brand, index) => (
            <a
              className={`brand-directory-card brand-directory-card--${brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              href={`/collections/sunglasses?brand=${brand.filter}`}
              key={`${brand.name}-${index}`}
              aria-label={`Explore ${brand.name} eyewear`}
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
