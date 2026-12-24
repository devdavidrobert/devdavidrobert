import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { notes } from "@/lib/notes";
import davidPortraitImg from "@/assets/images/david-robert.jpg";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {diagonal ? <path d="M6 18 18 6M8 6h10v10" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}

export default function HomeBento() {
  const featured = [projectsData[0], projectsData[1], projectsData[3]];

  return (
    <main className="home-page">
      <section className="studio-hero" aria-labelledby="hero-title">
        <div className="studio-copy">
          <p className="location-label"><span className="location-dot" /> Nairobi, Kenya</p>
          <h1 id="hero-title">Building for the web.<br /><em>Making data useful.</em></h1>
          <p className="studio-description">
            I’m David Robert, a software developer and data analyst. I build digital experiences and turn sales data into clear, actionable reporting.
          </p>
          <div className="studio-actions">
            <Link className="studio-primary" href="/projects">Explore my work <Arrow /></Link>
            <Link className="studio-secondary" href="/contact">Get in touch <Arrow diagonal /></Link>
          </div>
        </div>

        <div className="portrait-art" aria-label="David Robert portrait">
          <div className="portrait-grid" aria-hidden="true" />
          <svg className="portrait-orbits" aria-hidden="true" viewBox="0 0 420 390" fill="none">
            <ellipse cx="210" cy="190" rx="198" ry="153" transform="rotate(-27 210 190)" />
            <ellipse cx="210" cy="190" rx="198" ry="129" transform="rotate(-27 210 190)" />
            <ellipse cx="210" cy="190" rx="198" ry="105" transform="rotate(-27 210 190)" />
          </svg>
          <span className="portrait-index" aria-hidden="true">FIG. 01</span>
          <span className="portrait-spark" aria-hidden="true">✳</span>
          <div className="portrait-arch">
            <Image src={davidPortraitImg} alt="David Robert" fill priority sizes="(max-width: 760px) 70vw, 340px" />
          </div>
          <div className="portrait-caption"><span>DAVID ROBERT</span><span>DR / 01</span></div>
        </div>
      </section>

      <div className="discipline-strip" aria-label="Areas of practice">
        <span className="strip-intro">Areas of practice</span>
        <span><i />Software development</span>
        <span><i />Data analysis</span>
        <span><i />Sales operations</span>
      </div>

      <section className="studio-work" aria-labelledby="work-heading">
        <div className="studio-section-head">
          <div>
            <p className="studio-kicker"><span>01</span> / Portfolio</p>
            <h2 id="work-heading">Selected work</h2>
          </div>
          <Link className="studio-section-link" href="/projects">All projects <Arrow /></Link>
        </div>
        <div className="studio-project-grid">
          {featured.map((project, index) => {
            const study = caseStudies[project.title];
            return (
              <Link className="studio-project" key={project.title} href={`/projects/${study.slug}`}>
                <div className={`studio-project-art art-${index}`}>
                  <div className="project-browser">
                    <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{new URL(project.demoUrl).hostname.replace("www.", "")}</span></div>
                    <div className="browser-image">
                      <Image src={project.imageUrl} alt="" fill sizes="(max-width: 760px) 90vw, 45vw" />
                    </div>
                  </div>
                  <span className="project-art-number" aria-hidden="true">0{index + 1}</span>
                </div>
                <div className="studio-project-info">
                  <div>
                    <p className="project-category">{study.role} <span>·</span> {study.timeline}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-arrow"><Arrow diagonal /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="studio-notes" aria-labelledby="notes-heading">
        <div className="studio-section-head">
          <div><p className="studio-kicker"><span>02</span> / Writing</p><h2 id="notes-heading">Field notes</h2></div>
          <Link className="studio-section-link" href="/notes">All notes <Arrow /></Link>
        </div>
        <div className="studio-note-list">
          {notes.map((note) => (
            <Link href={`/notes/${note.slug}`} className="studio-note" key={note.slug}>
              <span className="note-index">{note.topic} · {note.readTime} read</span>
              <h3>{note.title}</h3><Arrow diagonal />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
