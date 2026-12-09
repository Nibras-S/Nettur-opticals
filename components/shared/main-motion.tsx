"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function MainMotion({
  children,
}: {
  children: React.ReactNode;
}) {
  const mainRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const main = mainRef.current;
      if (!main) return;

      const sections = Array.from(main.querySelectorAll<HTMLElement>("section, article")).filter(
        (element) =>
          !element.classList.contains("hero") &&
          !element.parentElement?.closest("section, article"),
      );

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      const heroTitle = main.querySelector<HTMLElement>(".hero-content h1");
      const heroButton = main.querySelector<HTMLElement>(".hero-content .button");
      if (heroTitle || heroButton) {
        const intro = gsap.timeline({ delay: 0.12 });
        if (heroTitle) {
          intro.fromTo(
            heroTitle,
            { autoAlpha: 0, y: 34 },
            { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" },
          );
        }
        if (heroButton) {
          intro.fromTo(
            heroButton,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.65, ease: "power3.out" },
            "-=0.52",
          );
        }
      }

      const headings = Array.from(main.querySelectorAll<HTMLElement>("h1, h2")).filter(
        (heading) => !heading.closest(".hero"),
      );
      headings.forEach((heading) => {
        gsap.fromTo(
          heading,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: heading,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: mainRef, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <main id="main" ref={mainRef}>
      {children}
    </main>
  );
}
