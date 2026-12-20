import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="content-page">
      <div className="about-layout">
        <div>
          <div className="page-intro">
            <p className="eyebrow">About</p>
            <h1 className="page-heading">David Robert</h1>
            <p>
              Software Developer &amp; Data Analyst based in Nairobi, Kenya — currently serving as Sales Operations Coordinator at Kenafric Beverages and Bottling Ltd.
            </p>
          </div>
          <div className="about-copy">
            <p>
              I build responsive websites and interactive applications with Next.js, React, and TypeScript. My analytical work turns raw sales and CRM data into clear reporting, trend analysis, and practical forecasts.
            </p>
            <p>
              My background spans credit analysis, systems and process work, and retail operations. That operational context shapes how I design digital tools and explain metrics to non-technical teams.
            </p>
            <p>
              Outside software and analysis, I write and produce Scripture-inspired worship music as a pianist and bassist.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/projects">
                Explore my work →
              </Link>
              <Link className="button-secondary" href="/music">
                Listen to music →
              </Link>
              <Link className="button-secondary" href="/now">
                Now in Nairobi →
              </Link>
            </div>
          </div>
        </div>
        <div className="about-portrait-wrap">
          <Image
            src="/images/david-robert.jpg"
            alt="Portrait of David Robert"
            width={698}
            height={698}
            sizes="(max-width: 850px) 70vw, 30vw"
            className="about-portrait"
          />
        </div>
      </div>

      <section className="about-sublinks" aria-label="Background and practice">
        <div className="practice-grid">
          <article className="practice-card">
            <p className="eyebrow">Background</p>
            <h2>Experience</h2>
            <p>Roles spanning sales operations, sales analysis, credit analysis, systems design, and retail management.</p>
            <p className="practice-evidence">
              <Link className="text-link" href="/experience">
                View full timeline →
              </Link>
            </p>
          </article>
          <article className="practice-card">
            <p className="eyebrow">Practice</p>
            <h2>Skills in use</h2>
            <p>How web engineering, interactive interfaces, and commercial reporting come together across real work.</p>
            <p className="practice-evidence">
              <Link className="text-link" href="/skills">
                See skills in practice →
              </Link>
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
