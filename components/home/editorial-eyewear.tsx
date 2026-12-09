import Image from "next/image";
import Link from "next/link";

export default function EditorialEyewear() {
  return (
      <section
        className="editorial-eyewear"
        aria-labelledby="editorial-eyewear-title"
      >
        <div className="editorial-eyewear-main">
          <Image
            src="/images/editorial/lady.png"
            alt="Close-up portrait of a woman wearing gold eyeglasses"
            fill
            sizes="(max-width: 767px) 100vw, 62vw"
          />
          <Link href="/collections/eyeglasses" className="editorial-eyewear-cta">
            Explore eyeglasses <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="editorial-eyewear-aside">
          <div className="editorial-eyewear-copy">
            <Link
              href="/"
              className="editorial-eyewear-brand"
              aria-label="Nettur Opticals home"
            >
              <Image
                src="/branding/nettur-logo.png"
                alt="Nettur Opticals"
                width={329}
                height={78}
              />
            </Link>
            <h2 id="editorial-eyewear-title">Visionary by design.</h2>
            <p>
              Eyewear for the everyday and the unexpected. Explore considered
              styles and find a frame that feels right with guidance from our
              team.
            </p>
          </div>
          <div className="editorial-eyewear-detail">
            <Image
              src="/images/editorial/gold-frame-detail.png"
              alt="Close-up detail of a gold eyeglass frame and hinge"
              fill
              sizes="(max-width: 767px) 42vw, 38vw"
            />
          </div>
        </div>
      </section>
  );
}
