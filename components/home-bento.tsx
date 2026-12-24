import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { notes } from "@/lib/notes";

const portraitUrl = "/assets/aistudio/F1028CD4-9A04-47A7-AEE0-2C8E2D583281_1_105_c_8cf10269.jpeg";

export default function HomeBento() {
  const featured = [projectsData[0], projectsData[1], projectsData[3]];
  const recentNotes = notes.slice(0, 3);

  return (
    <main className="home-page">
      {/* Split Editorial Hero */}
      <section className="hero-split" aria-labelledby="hero-title">
        <div className="hero-split-copy">
          <p className="eyebrow">Nairobi, Kenya · Software Development &amp; Data Analysis</p>
          <h1 id="hero-title" className="hero-title">
            Building clear web products and practical sales reporting.
          </h1>
          <p className="hero-description">
            I’m David Robert, a Sales Operations Coordinator, software developer, and data analyst. I build fast Next.js websites and turn commercial data into reporting teams can act on.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="/projects">
              View selected work
            </Link>
            <Link className="button-secondary" href="/contact">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="hero-portrait-frame">
          <Image
            src={portraitUrl}
            alt="Portrait of David Robert"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 40vw"
            className="hero-portrait-img"
          />
        </div>
      </section>

      {/* Clean Snapshot Row below Hero */}
      <section className="proof-strip" aria-label="Portfolio summary">
        <div className="proof-item">
          <p className="proof-num">04</p>
          <p className="proof-label">Shipped web projects and case studies</p>
        </div>
        <div className="proof-item">
          <p className="proof-num">05+</p>
          <p className="proof-label">Years across retail operations, systems, and analytics</p>
        </div>
        <div className="proof-item">
          <p className="proof-num">01</p>
          <p className="proof-label">Field note on sales reporting</p>
        </div>
        <div className="proof-item">
          <p className="proof-num">NBO</p>
          <p className="proof-label">Based in Nairobi, working across Kenya</p>
        </div>
      </section>

      {/* Selected Work Bento Grid */}
      <section className="bento-section" aria-labelledby="work-heading">
        <div className="section-top">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-heading">Case studies</h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects →
          </Link>
        </div>

        <div className="bento-grid">
          {featured.map((project, idx) => {
            const study = caseStudies[project.title];
            const spanClass = idx === 0 ? "bento-span-7" : idx === 1 ? "bento-span-5" : "bento-span-12";
            return (
              <Link
                key={project.title}
                href={`/projects/${study.slug}`}
                className={`bento-card ${spanClass}`}
              >
                {idx === 2 ? (
                  <div className="bento-wide-row">
                    <div>
                      <div className="bento-meta">
                        <span>Case study 0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.timeline}</span>
                      </div>
                      <h3 className="bento-title">{project.title}</h3>
                      <p className="bento-body">{project.description}</p>
                    </div>
                    <div className="bento-media">
                      <Image
                        src={project.imageUrl}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 900px) 100vw, 45vw"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <div className="bento-meta">
                        <span>Case study 0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.timeline}</span>
                      </div>
                      <h3 className="bento-title">{project.title}</h3>
                      <p className="bento-body">{study.problem}</p>
                    </div>
                    <div className="bento-media">
                      <Image
                        src={project.imageUrl}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 900px) 100vw, 50vw"
                        priority={idx === 0}
                      />
                    </div>
                  </>
                )}
                <div className="bento-footer">
                  <span className="bento-stack">{project.tags.join(" · ")}</span>
                  <span className="text-link">Read case study →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Notes & Experience Preview */}
      <section className="bento-section" aria-labelledby="notes-heading">
        <div className="section-top">
          <div>
            <p className="eyebrow">Writing</p>
            <h2 id="notes-heading">Notes</h2>
          </div>
          <Link className="text-link" href="/notes">
            All notes →
          </Link>
        </div>

        <div className="notes-grid">
          {recentNotes.map((note) => (
            <article className="note-card" key={note.slug}>
              <div className="bento-meta">
                <span>{note.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{note.date}</span>
                <span aria-hidden="true">·</span>
                <span>{note.readTime}</span>
              </div>
              <h3>
                <Link href={`/notes/${note.slug}`} className="card-heading-link">
                  {note.title}
                </Link>
              </h3>
              <p>{note.summary}</p>
              <Link className="text-link" href={`/notes/${note.slug}`}>
                Read note →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
