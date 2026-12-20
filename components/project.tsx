import Image from "next/image";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";

type ProjectProps = (typeof projectsData)[number] & { index?: number };

export default function Project({ title, tags, imageUrl, githubUrl, demoUrl, index = 0 }: ProjectProps) {
  const study = caseStudies[title];
  return (
    <article className="project-card" id={study.slug}>
      <div className="project-image">
        <Image src={imageUrl} alt={title + " website screenshot"} fill sizes="(max-width: 850px) 90vw, 42vw" />
      </div>
      <div className="project-content">
        <p className="project-index">Case study · {String(index + 1).padStart(2, "0")}</p>
        <h3>{title}</h3>
        <dl className="project-details">
          <div><dt>Problem</dt><dd>{study.problem}</dd></div>
          <div><dt>Approach</dt><dd>{study.approach}</dd></div>
          <div><dt>Delivery</dt><dd>{study.outcome}</dd></div>
        </dl>
        <ul className="project-tags" aria-label="Technologies used">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-links">
          {demoUrl && <a href={demoUrl} target="_blank" rel="noopener noreferrer">Visit live project <span aria-hidden="true">↗</span></a>}
          {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer">View code <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  );
}
