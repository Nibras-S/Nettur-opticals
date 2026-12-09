"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setIsReady(true);
    }
  }, []);

  return (
    <div className="hero-image">
      <div
        className={`hero-video-poster${isReady ? " is-ready" : ""}`}
        aria-hidden="true"
      />
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={() => setIsReady(true)}
        aria-hidden="true"
      >
        <source
          src="/videos/heromobile.mp4"
          type="video/mp4"
          media="(max-width: 767px)"
        />
        <source src="/videos/desktophero.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
