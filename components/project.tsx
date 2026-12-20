import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";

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
        <p className="project-index">Case study {String(index + 1).padStart(2, "0")}</p>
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
            <dt>Problem</dt>
            <dd>{study.problem}</dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>{study.outcome}</dd>
          </div>
          <div>
            <dt>What I’d change</dt>
            <dd>{study.reflection}</dd>
          </div>
        </dl>
        <p className="project-stack-line">{tags.join(" · ")}</p>
        <div className="project-links">
          <Link href={`/projects/${study.slug}`} className="text-link">
            Read full case study →
          </Link>
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              Visit live site ↗
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              Source code ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
