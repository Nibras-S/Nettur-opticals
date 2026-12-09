import Image from "next/image";

export default function FounderNote() {
  return (
    <section className="founder-note" aria-labelledby="founder-note-title">
      <div className="founder-note-copy">
        <p className="founder-note-eyebrow">A NOTE FROM OUR FOUNDER</p>
        <h2 id="founder-note-title">
          A personal approach to <em>seeing well.</em>
        </h2>
        <div className="founder-note-message">
          <p>
            Finding the right eyewear starts with listening. {" "}
            <span className="founder-note-message-detail">
              We take the time to understand your needs and help you explore
              frames and lenses that feel right for everyday life.
            </span>
          </p>
        </div>
        <div className="founder-note-signature">
          <strong>Rajeesh K.R.</strong>
          <span>Founder, Nettur Opticals</span>
        </div>
      </div>
      <div className="founder-note-portrait">
        <Image
          src="/images/rajesh-founder.png"
          alt="Rajeesh K.R., founder of Nettur Opticals"
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
        />
        <div className="founder-note-signature founder-note-signature--overlay">
          <strong>Rajeesh K.R.</strong>
          <span>Founder, Nettur Opticals</span>
        </div>
      </div>
    </section>
  );
}
