import { notFound } from "next/navigation";
import Link from "next/link";
import { collections, whatsapp } from "@/data/site";
import {
  PageHero,
  Eyebrow,
  Photo,
  Breadcrumbs,
  VisitCTA,
  ImageNote,
} from "@/components/shared/ui";
import { metadata as meta } from "@/lib/seo";
export function generateStaticParams() {
  return collections.map((x) => ({ slug: x.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  return c
    ? meta(
        `${c.title} in Thalassery`,
        `${c.description} Explore ${c.title.toLowerCase()} with Nettur Opticals in Thalassery.`,
        `/collections/${slug}`,
      )
    : { title: "Collection not found" };
}
export default async function Category({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Collections", href: "/collections" },
          { name: c.title },
        ]}
      />
      <PageHero
        label={c.label}
        title={c.headline}
        description={c.intro}
        image={c.image}
        alt={c.alt}
      />
      <section className="muted-section section">
        <div className="wrap">
          <Eyebrow>CONSIDERED FOR YOU</Eyebrow>
          <h2>
            It starts with
            <br />
            <em>your point of view.</em>
          </h2>
          <div className="details-grid">
            {c.details.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="button-row">
            <a
              href={whatsapp(c.title)}
              className="button"
              target="_blank"
              rel="noreferrer"
            >
              Enquire about {c.title.toLowerCase()}
            </a>
            <Link href="/contact" className="underlined">
              Find our store
            </Link>
          </div>
          <p className="intro-text">
            Images show illustrative styles. Please contact the store for
            current products, brands and availability.
          </p>
        </div>
      </section>
      <section className="section wrap">
        <Eyebrow>MORE TO DISCOVER</Eyebrow>
        <h2>
          Another way
          <br />
          <em>to see things.</em>
        </h2>
        <div className="details-grid">
          {collections
            .filter((x) => x.slug !== slug)
            .map((x) => (
              <article key={x.slug}>
                <Link href={`/collections/${x.slug}`}>
                  <Photo src={x.image} alt={x.alt} className="related-photo" />
                  <h3 style={{ marginTop: 20 }}>{x.title}</h3>
                  <p>{x.description}</p>
                  <span className="underlined" style={{ marginTop: 20 }}>
                    Explore {x.title.toLowerCase()}
                  </span>
                </Link>
              </article>
            ))}
        </div>
      </section>
      <VisitCTA />
      <div className="wrap">
        <ImageNote />
      </div>
    </>
  );
}
