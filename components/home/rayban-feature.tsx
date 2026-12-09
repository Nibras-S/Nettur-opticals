import Image from "next/image";
import Link from "next/link";

export default function RayBanFeature() {
  return (
    <section className="rayban-feature" aria-labelledby="rayban-title">
      <div className="rayban-feature-inner">
        <header className="rayban-feature-header">
          <p className="rayban-wordmark">Ray-Ban</p>
          <p className="rayban-partner">Official partner</p>
        </header>
        <div className="rayban-feature-layout">
          <div className="rayban-feature-image">
            <Image
              src="/images/rayban-campaign.png"
              alt="Man wearing black sunglasses in a city setting"
              fill
              sizes="(max-width: 767px) 90vw, 50vw"
            />
            <div className="rayban-image-copy">
              <h2 id="rayban-title">A classic frame. Your point of view.</h2>
              <p>Discover Ray-Ban eyewear at Nettur Opticals.</p>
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
              Explore Ray-Ban <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
