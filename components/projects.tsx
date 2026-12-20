"use client";

import { projectsData } from "@/lib/data";
import { useLocale } from "@/context/locale-context";
import { copy } from "@/lib/i18n";
import Project from "./project";

export default function Projects() {
  const { locale } = useLocale();
  const t = copy[locale].work;

  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="page-heading">{t.heading}</h1>
        <p>{t.intro}</p>
      </div>
      <div className="work-list">
        {projectsData.map((project, index) => (
          <Project key={project.title} {...project} index={index} />
        ))}
      </div>
    </div>
  );
}
