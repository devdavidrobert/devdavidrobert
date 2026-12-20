import { projectsData } from "@/lib/data";
import Project from "./project";

export default function Projects() {
  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Portfolio</p>
        <h1 className="page-heading">Project case studies</h1>
        <p>Websites and interactive experiences built for organizations in Kenya. Explore the problem, approach and delivery for each project.</p>
      </div>
      <div className="work-list">
        {projectsData.map((project, index) => <Project key={project.title} {...project} index={index} />)}
      </div>
    </div>
  );
}
