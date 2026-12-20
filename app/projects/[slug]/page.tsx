import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

function findProjectBySlug(slug: string) {
  for (const project of projectsData) {
    const study = caseStudies[project.title];
    if (study && study.slug === slug) return { project, study };
  }
  return null;
}

export function generateStaticParams() {
  return Object.values(caseStudies).map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = findProjectBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.project.title,
    description: entry.study.problem,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const entry = findProjectBySlug(slug);
  if (!entry) notFound();

  const { project, study } = entry;

  return (
    <main className="content-page">
      <Link href="/projects" className="text-link">
        ← All case studies
      </Link>

      <div className="page-intro" style={{ marginTop: "2rem" }}>
        <p className="eyebrow">
          {study.role} · {study.timeline}
        </p>
        <h1 className="page-heading">{project.title}</h1>
        <p>{project.description}</p>
        <div className="hero-actions">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              Visit live site ↗
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              View source code ↗
            </a>
          )}
        </div>
      </div>

      <div className="case-hero-image">
        <Image
          src={project.imageUrl}
          alt={`${project.title} full screenshot`}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 80vw"
        />
      </div>

      <section className="case-grid" aria-label="Case study details">
        <div className="case-block">
          <p className="eyebrow">01</p>
          <h2>Problem</h2>
          <p>{study.problem}</p>
        </div>
        <div className="case-block">
          <p className="eyebrow">02</p>
          <h2>Approach</h2>
          <p>{study.approach}</p>
        </div>
        <div className="case-block">
          <p className="eyebrow">03</p>
          <h2>Outcome</h2>
          <p>{study.outcome}</p>
        </div>
        <div className="case-block">
          <p className="eyebrow eyebrow-warm">04</p>
          <h2>What I’d change next time</h2>
          <p>{study.reflection}</p>
        </div>
      </section>

      <div
        className="dashboard-note"
        style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem" }}
      >
        <span>
          <strong>Stack:</strong> {project.tags.join(" · ")}
        </span>
        <Link href="/contact" className="text-link">
          Discuss a similar project →
        </Link>
      </div>
    </main>
  );
}
