import Image from "next/image";
import Link from "next/link";
import gryntor from "@/assets/images/gryntor.png";

export default function Intro() {
  return (
    <section className="hero" data-analytics-section="Introduction" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">David Robert · Nairobi, Kenya</p>
        <h1 id="hero-title">Digital products and data insights for growing teams.</h1>
        <p className="hero-description">
          Software developer and data analyst building responsive web experiences and clear sales reporting for employers and clients.
        </p>
        <div className="hero-actions">
          <Link className="button-primary" href="/projects">
            Explore my work <span aria-hidden="true">↗</span>
          </Link>
          <Link className="button-secondary" href="/data-work">
            View sample dashboard <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <figure className="hero-figure">
        <div className="figure-label">
          <span>Selected work</span>
          <span>01 / 06</span>
        </div>
        <div className="hero-image">
          <Image
            src={gryntor}
            alt="Gryntor Technologies website showing its homepage"
            priority
            sizes="(max-width: 800px) 90vw, 42vw"
          />
        </div>
        <figcaption>
          <span>Gryntor Technologies</span>
          <span>Corporate website</span>
        </figcaption>
      </figure>
    </section>
  );
}
