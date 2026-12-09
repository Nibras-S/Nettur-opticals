import Image from "next/image";
import Link from "next/link";

export default function EditorialEyewear() {
  return (
    <section className="editorial-eyewear" aria-labelledby="editorial-eyewear-title">
      <div className="editorial-eyewear-main">
        <Image
          src="/images/editorial/gold-eyewear-portrait.png"
          alt="Close portrait of a woman wearing delicate gold eyeglasses"
          fill
          sizes="(max-width: 767px) 100vw, 62vw"
          priority={false}
        />
      </div>

      <div className="editorial-eyewear-aside">
        <div className="editorial-eyewear-copy">
          <p className="editorial-eyewear-wordmark">A closer look</p>
          <h2 id="editorial-eyewear-title">Visionary by design.</h2>
          <p>
            The right frame brings together shape, comfort and the details that
            feel like you. Explore your options with our team.
          </p>
          <Link href="/collections/eyeglasses" className="editorial-eyewear-cta">
            Explore eyeglasses <span aria-hidden="true">→</span>
          </Link>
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
