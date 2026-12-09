"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides: {
  image: string;
  alt: string;
  mobileImage?: string;
  mobileVideo?: string;
  mobileAlt?: string;
  title: string;
  titleLineTwo?: string;
  caption: string;
}[] = [
  {
    image: "/images/rayban-campaign-woman.png",
    alt: "Woman wearing black sunglasses in warm city light",
    mobileImage: "/images/rayban-meta-glasses-mobile.png",
    mobileAlt: "Black Ray-Ban Meta glasses shown from the front",
    title: "Iconic style.",
    titleLineTwo: "Smarter moments.",
    caption: "Ray-Ban style meets hands-free Meta technology.",
  },
  {
    image: "/images/rayban-campaign-coast.png",
    alt: "Man wearing aviator sunglasses on a sunny coastal promenade",
    mobileImage: "/images/rayban-meta-video-poster.jpg",
    mobileVideo: "/media/rayban-meta-campaign.mp4",
    mobileAlt: "Ray-Ban Meta campaign featuring people wearing smart glasses",
    title: "AI glasses: the all-in-one gift.",
    caption: "Camera, audio and eyewear, brought together in one frame.",
  },
  {
    image: "/images/rayban-campaign-coast.png",
    alt: "Ray-Ban eyewear campaign portrait",
    mobileImage: "/images/rayban-mobile-now.png",
    mobileAlt: "Woman wearing black Ray-Ban sunglasses against a red backdrop",
    title: "A fresh point of view.",
    caption: "Explore Ray-Ban styles with our team.",
  },
];

export default function RayBanFeature() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [allowMotion, setAllowMotion] = useState(false);
  const currentSlideIndex = activeSlide % slides.length;
  const slide = slides[currentSlideIndex];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAllowMotion(!reduceMotion.matches);
    if (reduceMotion.matches) return;

    slides.forEach((slide) => {
      const image = new window.Image();
      image.src = slide.image;
      if (slide.mobileImage) {
        const mobileImage = new window.Image();
        mobileImage.src = slide.mobileImage;
      }
    });
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches || slides[currentSlideIndex]?.mobileVideo) return;

    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [currentSlideIndex]);

  return (
    <section
      className="rayban-feature"
      aria-label="Ray-Ban eyewear feature"
      aria-roledescription="carousel"
    >
      <div className="rayban-desktop-meta">
        <Image
          src="/images/rayban-meta-desktop.png"
          alt="Woman and man wearing Ray-Ban sunglasses against a red backdrop"
          fill
          sizes="100vw"
        />
        <div className="rayban-desktop-meta-shade" aria-hidden="true" />
        <div className="rayban-desktop-partner-row">
          <Image
            className="rayban-official-logo rayban-official-logo-top"
            src="/images/rayban-logo-white.png"
            alt=""
            aria-hidden="true"
            width={2330}
            height={1152}
          />
          <span>Official partner</span>
        </div>
        <div className="rayban-desktop-meta-lockup" role="img" aria-label="Ray-Ban Meta">
          <Image
            className="rayban-official-logo rayban-official-logo-lockup"
            src="/images/rayban-logo-white.png"
            alt=""
            aria-hidden="true"
            width={2330}
            height={1152}
          />
          <span className="rayban-desktop-meta-divider" aria-hidden="true" />
          <Image
            className="rayban-official-logo rayban-meta-logo-lockup"
            src="/images/meta-logo-white.png"
            alt=""
            aria-hidden="true"
            width={1712}
            height={346}
          />
        </div>
        <div className="rayban-desktop-meta-copy">
          <h2>AI glasses: the all-in-one gift</h2>
          <p>Camera, audio and eyewear, brought together in one frame.</p>
        </div>
        <Link className="rayban-feature-button rayban-desktop-meta-cta" href="/brands">
          Explore Ray-Ban <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="rayban-feature-inner rayban-mobile-carousel">
        <header className="rayban-feature-header">
          <span className="rayban-mobile-brand-lockup" role="img" aria-label="Ray-Ban Meta">
            <span className="rayban-wordmark">
              <Image
                src="/images/rayban-logo-white.png"
                alt=""
                aria-hidden="true"
                width={2330}
                height={1152}
              />
            </span>
            <span className="rayban-mobile-brand-divider" aria-hidden="true" />
            <Image
              className="rayban-mobile-meta-logo"
              src="/images/meta-logo-white.png"
              alt=""
              aria-hidden="true"
              width={1712}
              height={346}
            />
          </span>
          <p className="rayban-partner">Official partner</p>
        </header>
        <div className="rayban-feature-layout">
          <div className="rayban-feature-visual">
            <div
              className={`rayban-feature-image${slide.mobileImage?.includes("meta-glasses") ? " is-meta-product" : ""}`}
              aria-live="off"
            >
              <Image
                key={slide.image}
                className={`rayban-feature-image-desktop${slide.mobileImage ? " has-mobile-image" : ""}`}
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 767px) 90vw, 50vw"
              />
              {slide.mobileVideo ? (
                <video
                  key={slide.mobileVideo}
                  className="rayban-feature-image-mobile rayban-feature-video"
                  autoPlay={allowMotion}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={slide.mobileImage}
                  aria-hidden="true"
                >
                  <source src={slide.mobileVideo} type="video/mp4" />
                </video>
              ) : slide.mobileImage ? (
                <Image
                  key={slide.mobileImage}
                  className="rayban-feature-image-mobile"
                  src={slide.mobileImage}
                  alt={slide.mobileAlt ?? slide.alt}
                  fill
                  sizes="(max-width: 767px) 90vw, 50vw"
                />
              ) : null}
              <div className="rayban-image-copy">
                <h2 id="rayban-title">
                  {slide.title}
                  {slide.titleLineTwo && <span>{slide.titleLineTwo}</span>}
                </h2>
                <p>{slide.caption}</p>
              </div>
            </div>
            <div
              className="rayban-slide-indicators"
              aria-label="Campaign slides"
            >
              {slides.map((item, index) => (
                <button
                  key={`${item.mobileImage ?? item.image}-${index}`}
                  type="button"
                  aria-label={`Show campaign slide ${index + 1} of ${slides.length}`}
                  aria-current={index === currentSlideIndex ? "true" : undefined}
                  onClick={() => setActiveSlide(index)}
                >
                  <span className={index === currentSlideIndex ? "is-active" : ""} />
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
