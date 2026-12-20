"use client";

import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { useLocale } from "@/context/locale-context";
import { copy } from "@/lib/i18n";

type ProjectProps = (typeof projectsData)[number] & { index?: number };

export default function Project({
  title,
  tags,
  imageUrl,
  githubUrl,
  demoUrl,
  index = 0,
}: ProjectProps) {
  const study = caseStudies[title];
  const { locale } = useLocale();
  const t = copy[locale].work;

  return (
    <article className="project-card" id={study.slug}>
      <Link href={`/projects/${study.slug}`} className="project-image" aria-label={`Read ${title} case study`}>
        <Image
          src={imageUrl}
          alt={title + " website screenshot"}
          fill
          sizes="(max-width: 850px) 90vw, 42vw"
        />
      </Link>
      <div className="project-content">
        <p className="project-index">
          {copy[locale].bento.caseStudyLabel} {String(index + 1).padStart(2, "0")}
        </p>
        <h3>
          <Link href={`/projects/${study.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
            {title}
          </Link>
        </h3>
        <div className="project-meta-row">
          <span>{study.role}</span>
          <span aria-hidden="true">·</span>
          <span>{study.timeline}</span>
        </div>
        <dl className="project-details">
          <div>
            <dt>{t.problem}</dt>
            <dd>{study.problem}</dd>
          </div>
          <div>
            <dt>{t.outcome}</dt>
            <dd>{study.outcome}</dd>
          </div>
          <div>
            <dt>{t.nextTime}</dt>
            <dd>{study.reflection}</dd>
          </div>
        </dl>
        <p className="project-stack-line">{tags.join(" · ")}</p>
        <div className="project-links">
          <Link href={`/projects/${study.slug}`} className="text-link">
            {copy[locale].bento.viewCaseStudy} →
          </Link>
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              {t.visitLive} ↗
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              {t.viewCode} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
