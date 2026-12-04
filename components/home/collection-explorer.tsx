"use client";
import { useState } from "react";
import Link from "next/link";
import { collections, whatsapp } from "@/data/site";
import { Photo, Eyebrow } from "@/components/shared/ui";
export default function CollectionExplorer() {
  const [active, setActive] = useState(0);
  const c = collections[active];
  return (
    <section className="section collections-explorer" id="collections">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <Eyebrow>YOUR STYLE. YOUR PERSPECTIVE.</Eyebrow>
            <h2>
              Find your
              <br />
              <em>kind of clarity.</em>
            </h2>
          </div>
          <p>
            For the everyday. For the unexpected.
            <br />
            Eyewear that fits the way you live.
          </p>
        </div>
        <div
          className="collection-tabs"
          role="tablist"
          aria-label="Explore collections"
        >
          {collections.map((item, i) => (
            <button
              id={`tab-${item.slug}`}
              role="tab"
              aria-controls="collection-panel"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                let n = i;
                if (e.key === "ArrowRight") n = (i + 1) % collections.length;
                else if (e.key === "ArrowLeft")
                  n = (i + collections.length - 1) % collections.length;
                else if (e.key === "Home") n = 0;
                else if (e.key === "End") n = collections.length - 1;
                else return;
                e.preventDefault();
                setActive(n);
                document.getElementById(`tab-${collections[n].slug}`)?.focus();
              }}
              key={item.slug}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div
          id="collection-panel"
          role="tabpanel"
          aria-labelledby={`tab-${c.slug}`}
          tabIndex={0}
          className="collection-panel"
        >
          <Photo
            key={c.image}
            src={c.image}
            alt={c.alt}
            className={`collection-image ${c.slug}`}
          />
          <div className="collection-copy" key={c.slug}>
            <p className="eyebrow">{c.label}</p>
            <h3>
              {c.title}
              <span>with a point of view.</span>
            </h3>
            <p>{c.description}</p>
            <div className="button-row">
              <Link className="button" href={`/collections/${c.slug}`}>
                Discover {c.title.toLowerCase()}
              </Link>
              <a
                className="underlined"
                href={whatsapp(c.title)}
                target="_blank"
                rel="noreferrer"
              >
                Enquire now
              </a>
            </div>
            <span className="collection-footnote">
              A selection to discover in store. Imagery is illustrative.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
