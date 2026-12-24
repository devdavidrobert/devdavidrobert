import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { notes } from "@/lib/notes";
import SignalField from "@/components/signal-field";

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
      <section className="tech-hero" aria-labelledby="hero-title">
        <div className="tech-hero-copy">
          <p className="tech-location"><span /> Nairobi, Kenya</p>
          <h1 id="hero-title">David Robert<span>.</span></h1>
          <p className="tech-role">Software developer &amp; data analyst</p>
          <p className="tech-description">
            I build digital experiences and turn sales data into clear, actionable reporting. My work brings software, analytics, and sales operations together.
          </p>
          <div className="tech-actions">
            <Link className="tech-primary" href="/projects">Explore my work <Arrow /></Link>
            <Link className="tech-secondary" href="/contact">Get in touch <Arrow diagonal /></Link>
          </div>
        </div>
        <SignalField />
      </section>

      <div className="tech-focus" aria-label="Areas of practice">
        <span className="focus-label">Areas of practice</span>
        <span><i />Software development</span>
        <span><i />Data analysis</span>
        <span><i />Sales operations</span>
      </div>

      <section className="tech-work" aria-labelledby="work-heading">
        <div className="tech-section-head">
          <div><p className="tech-kicker"><span>01</span> / Portfolio</p><h2 id="work-heading">Selected work</h2></div>
          <Link className="tech-section-link" href="/projects">All projects <Arrow /></Link>
        </div>
        <div className="tech-projects">
          {featured.map((project, index) => {
            const study = caseStudies[project.title];
            return (
              <Link className="tech-project" key={project.title} aria-label={`Read case study: ${project.title}`} href={`/projects/${study.slug}`}>
                <div className={`tech-project-visual visual-${index}`}>
                  <div className="tech-browser">
                    <div className="tech-browser-bar" aria-hidden="true"><i /><i /><i /><span>{new URL(project.demoUrl).hostname.replace("www.", "")}</span></div>
                    <div className="tech-browser-image">
                      <Image src={project.imageUrl} alt="" fill sizes="(max-width: 800px) 90vw, 55vw" />
                    </div>
                  </div>
                </div>
                <div className="tech-project-copy">
                  <p className="tech-project-meta"><span>0{index + 1}</span> / {study.timeline}</p>
                  <h3>{project.title}</h3>
                  <p className="tech-project-description">{study.problem}</p>
                  <div className="tech-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <span className="tech-project-link">Read case study <Arrow diagonal /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="tech-notes" aria-labelledby="notes-heading">
        <div className="tech-section-head">
          <div><p className="tech-kicker"><span>02</span> / Writing</p><h2 id="notes-heading">Field notes</h2></div>
          <Link className="tech-section-link" href="/notes">All notes <Arrow /></Link>
        </div>
        <div className="tech-note-list">
          {notes.map((note) => (
            <Link href={`/notes/${note.slug}`} className="tech-note" key={note.slug}>
              <span>{note.topic} · {note.readTime} read</span><h3>{note.title}</h3><Arrow diagonal />
            </Link>
          ))}
        </div>
      </section>

      <section className="tech-contact" aria-labelledby="contact-heading">
        <div><p className="tech-kicker"><span>03</span> / Contact</p><h2 id="contact-heading">Have a project in mind?</h2></div>
        <Link className="tech-primary" href="/contact">Get in touch <Arrow diagonal /></Link>
      </section>
    </main>
  );
}
