import Link from "next/link";

const practices = [
  {
    title: "Build responsive websites",
    description:
      "Use React, Next.js, TypeScript, and Tailwind CSS to organize service and product information across screen sizes.",
    evidence: "Gryntor Technologies",
    href: "/projects/gryntor-technologies",
  },
  {
    title: "Recover and relaunch web presence",
    description:
      "Rebuild outdated sites with clear service pages, SEO metadata, reliable hosting, and direct contact flows.",
    evidence: "Deola Digital Solutions",
    href: "/projects/deola-digital-solutions",
  },
  {
    title: "Design privacy-conscious public sites",
    description:
      "Structure community and organizational websites around clear governance and safeguarding requirements.",
    evidence: "KICCHI CARE Reform & Reintegration CBO",
    href: "/projects/kicchi-care",
  },
  {
    title: "Analyze sales performance",
    description:
      "Compile sales data, monitor target-vs-actual variance, channel mix, and trends to support commercial decisions.",
    evidence: "Experience timeline",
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
        {practices.map((item) => (
          <article className="practice-card" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p className="practice-evidence">
              <Link className="text-link" href={item.href}>
                {item.evidence} →
              </Link>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
