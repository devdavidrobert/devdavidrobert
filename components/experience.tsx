import { experiencesData } from "@/lib/data";

export default function Experience() {
  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Professional background</p>
        <h1 className="page-heading">Experience</h1>
        <p>Roles across sales operations, credit analysis, operations, and software engineering.</p>
      </div>
      <div className="experience-list">
        {experiencesData.map((item) => (
          <article className="experience-row" key={item.title}>
            <p className="note-meta">{item.date}</p>
            <div>
              <h2>{item.title}</h2>
              <p className="experience-location">{item.location}</p>
              {item.description && <p>{item.description}</p>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
