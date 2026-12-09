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
          <Link
            href="/collections/eyeglasses"
            className="editorial-eyewear-cta editorial-eyewear-cta-main"
          >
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
                className="editorial-eyewear-brand-full"
                src="/branding/nettur-logo.png"
                alt="Nettur Opticals"
                width={329}
                height={78}
              />
              <span className="editorial-eyewear-brand-compact">
                <Image
                  src="/branding/nettur-symbol.png"
                  alt=""
                  width={40}
                  height={40}
                />
                <span>NETTUR OPTICALS</span>
              </span>
            </Link>
            <h2 id="editorial-eyewear-title">Visionary by design.</h2>
            <p className="editorial-eyewear-subtitle">
              Carefully selected frames, crafted for comfort.
            </p>
          </div>
          <div className="editorial-eyewear-detail">
            <Image
              src="/images/editorial/glassframe.png"
              alt="Close-up detail of a gold eyeglass frame and hinge"
              fill
              sizes="(max-width: 767px) 42vw, 38vw"
            />
          </div>
          <Link
            href="/collections/eyeglasses"
            className="editorial-eyewear-cta editorial-eyewear-cta-mobile"
          >
            Explore eyeglasses <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
  );
}
