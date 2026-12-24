import { projectsData } from "@/lib/data";
import Project from "./project";

export default function Projects() {
  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Selected work</p>
        <h1 className="page-heading">Case studies</h1>
        <p>
          Web builds and interactive applications shaped by real operational context — with roles, outcomes, and what I would change next time.
        </p>
      </div>
      <div className="work-list">
        {projectsData.map((project, index) => (
          <Project key={project.title} {...project} index={index} />
        ))}
      </div>
    </div>
  );
}
