import Image from "next/image";
import Link from "next/link";

const portraitUrl = "/assets/aistudio/F1028CD4-9A04-47A7-AEE0-2C8E2D583281_1_105_c_8cf10269.jpeg";

export default function About() {
  return (
    <div className="content-page">
      <div className="about-layout">
        <div>
          <div className="page-intro">
            <p className="eyebrow">About</p>
            <h1 className="page-heading">David Robert</h1>
            <p>
              Software Developer &amp; Data Analyst based in Nairobi, Kenya — currently Sales Operations Coordinator at Kenafric Beverages and Bottling Ltd.
            </p>
          </div>
          <div className="about-copy">
            <p>
              I build fast, responsive web applications with Next.js, React, and TypeScript. In my analytical work, I turn raw CRM and sales spreadsheets into reporting that commercial teams actually act on.
            </p>
            <p>
              My path ran through retail shop management, systems design, and credit analysis before software and sales analytics. Seeing work from the ground floor shapes how I design tools and explain numbers.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/projects">
                Explore work →
              </Link>
              <Link className="button-secondary" href="/contact">
                Contact →
              </Link>
            </div>
          </div>
        </div>
        <div className="about-portrait-wrap">
          <Image
            src={portraitUrl}
            alt="Portrait of David Robert"
            width={749}
            height={1049}
            sizes="(max-width: 850px) 70vw, 30vw"
            className="about-portrait"
            priority
          />
        </div>
      </div>

      <section className="about-sublinks" aria-label="Background and practice">
        <div className="practice-grid">
          <article className="practice-card">
            <p className="eyebrow">Background</p>
            <h2>Experience</h2>
            <p>
              Roles spanning sales operations, sales analysis, credit analysis, systems design, and retail management.
            </p>
            <p className="practice-evidence">
              <Link className="text-link" href="/experience">
                Experience timeline →
              </Link>
            </p>
          </article>
          <article className="practice-card">
            <p className="eyebrow">Practice</p>
            <h2>Skills</h2>
            <p>
              How web engineering, interactive interfaces, and commercial reporting come together across real work.
            </p>
            <p className="practice-evidence">
              <Link className="text-link" href="/skills">
                Skills in practice →
              </Link>
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
