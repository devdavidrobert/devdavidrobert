import Link from "next/link";

const practices = [
  {
    title: "Build responsive websites",
    description: "Use React, Next.js, TypeScript and Tailwind CSS to organize service and product information across screen sizes.",
    evidence: "Gryntor Technologies",
    href: "/projects#gryntor-technologies",
  },
  {
    title: "Create interactive experiences",
    description: "Use React and TypeScript for interactive flows, including a promotional spin wheel and trivia application.",
    evidence: "Steam Energy Spin & Win Quiz",
    href: "/projects#steam-energy-quiz",
  },
  {
    title: "Publish multilingual content",
    description: "Build responsive video interfaces with language selection and integrated playback.",
    evidence: "KBBL Educational Video Platform",
    href: "/projects#kbbl-video-platform",
  },
  {
    title: "Analyze sales performance",
    description: "Use spreadsheets and reporting tools to compile sales data, monitor trends and support forecasting.",
    evidence: "Sales Analyst experience",
    href: "/experience",
  },
];

export default function Skills() {
  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Practice</p>
        <h1 className="page-heading">Skills in use</h1>
        <p>Explore how I apply development and analysis skills to projects and professional work.</p>
      </div>
      <div className="practice-grid">
        {practices.map(item => (
          <article className="practice-card" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p className="practice-evidence"><Link className="text-link" href={item.href}>{item.evidence} →</Link></p>
          </article>
        ))}
      </div>
    </div>
  );
}
