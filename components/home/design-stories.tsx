"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { designStories } from "@/data/discovery";
import { Eyebrow, Photo } from "@/components/shared/ui";
export default function DesignStories() {
  const [active, setActive] = useState(0);
  const [vertical, setVertical] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setVertical(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const story = designStories[active];
  return (
    <section className="section design-stories">
      <div className="wrap">
        <Eyebrow light>THERE’S MORE TO A PAIR OF GLASSES</Eyebrow>
        <h2 className="editorial-title">
          In the <em>details.</em>
        </h2>
        <div className="stories-layout">
          <div
            className="story-tabs"
            role="tablist"
            aria-label="Discover eyewear details"
            aria-orientation={vertical ? "vertical" : "horizontal"}
          >
            {designStories.map((item, i) => (
              <button
                key={item.name}
                id={`story-tab-${i}`}
                role="tab"
                aria-selected={active === i}
                aria-controls="story-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  let n = i;
                  if (e.key === "ArrowDown" || e.key === "ArrowRight")
                    n = (i + 1) % designStories.length;
                  else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
                    n = (i + designStories.length - 1) % designStories.length;
                  else if (e.key === "Home") n = 0;
                  else if (e.key === "End") n = designStories.length - 1;
                  else return;
                  e.preventDefault();
                  setActive(n);
                  document.getElementById(`story-tab-${n}`)?.focus();
                }}
              >
                <span>{item.name}</span>
                <small>{item.label}</small>
              </button>
            ))}
          </div>
          <div
            id="story-panel"
            role="tabpanel"
            aria-labelledby={`story-tab-${active}`}
            tabIndex={0}
            className="story-panel"
          >
            <Photo src={story.image} alt={story.alt} className="story-image" />
            <div className="story-copy">
              <div>
                <h3>{story.title}</h3>
                <p>{story.text}</p>
              </div>
              <Link className="button" href={story.href}>
                {story.cta}
              </Link>
            </div>
            <span className="story-image-note">Illustrative photography</span>
          </div>
        </div>
      </div>
    </section>
  );
}
