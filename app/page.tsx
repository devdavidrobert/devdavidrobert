import Link from "next/link";
import Intro from "@/components/intro";
import SectionViews from "@/components/section-views";
import Project from "@/components/project";
import { projectsData } from "@/lib/data";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main className="home-page">
      <SectionViews />
      <Intro />
      <section className="home-work" data-analytics-section="Selected work" aria-labelledby="work-title">
        <div className="section-top">
          <div><p className="eyebrow">Portfolio</p><h2 id="work-title">Selected work</h2></div>
          <Link className="text-link" href="/projects">All projects <span aria-hidden="true">→</span></Link>
        </div>
        <div className="work-list">
          {projectsData.slice(0, 3).map((project, index) => <Project key={project.title} {...project} index={index} />)}
        </div>
      </section>
      <section className="home-more" data-analytics-section="Experience and notes">
        <div><p className="eyebrow">Beyond the work</p><h2>Experience and notes</h2></div>
        <div className="more-links">
          <Link href="/skills">Skills in practice <span aria-hidden="true">→</span></Link>
          <Link href="/experience">Professional experience <span aria-hidden="true">→</span></Link>
          <Link href="/notes">Field notes <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
