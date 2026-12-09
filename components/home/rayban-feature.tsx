"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image: "/images/rayban-campaign.png",
    alt: "Man wearing black sunglasses in a city setting",
    title: "A classic frame. Your point of view.",
    caption: "Discover Ray-Ban eyewear at Nettur Opticals.",
  },
  {
    image: "/images/rayban-campaign-woman.png",
    alt: "Woman wearing black sunglasses in warm city light",
    title: "A little bold. A lot you.",
    caption: "Find a frame that feels unmistakably yours.",
  },
  {
    image: "/images/rayban-campaign-coast.png",
    alt: "Man wearing aviator sunglasses on a sunny coastal promenade",
    title: "A fresh point of view.",
    caption: "Explore Ray-Ban styles with our team.",
  },
];

export default function RayBanFeature() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    slides.slice(1).forEach((slide) => {
      const image = new window.Image();
      image.src = slide.image;
    });

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];

  return (
    <section
      className="rayban-feature"
      aria-labelledby="rayban-title"
      aria-roledescription="carousel"
    >
      <div className="rayban-feature-inner">
        <header className="rayban-feature-header">
          <p className="rayban-wordmark">Ray-Ban</p>
          <p className="rayban-partner">Official partner</p>
        </header>
        <div className="rayban-feature-layout">
          <div className="rayban-feature-visual">
            <div className="rayban-feature-image" aria-live="off">
              <Image
                key={slide.image}
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 767px) 90vw, 50vw"
              />
              <div className="rayban-image-copy">
                <h2 id="rayban-title">{slide.title}</h2>
                <p>{slide.caption}</p>
              </div>
            </div>
            <div
              className="rayban-slide-indicators"
              aria-label="Campaign slides"
            >
              {slides.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  aria-label={`Show campaign slide ${index + 1} of ${slides.length}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                  onClick={() => setActiveSlide(index)}
                >
                  <span className={index === activeSlide ? "is-active" : ""} />
                </button>
              ))}
            </div>
          </div>
          <div className="rayban-feature-copy">
            <div className="rayban-feature-detail">
              <p className="rayban-kicker">A NAME THAT SEES DIFFERENTLY</p>
              <h3>Make it unmistakably yours.</h3>
              <p>
                Explore Ray-Ban styles with our team. We’ll help you check
                what’s available in store and find a frame that feels right for
                you.
              </p>
            </div>
            <Link className="rayban-feature-button" href="/brands">
              Explore Ray-Ban <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
