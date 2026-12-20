"use client";

import { experiencesData } from "@/lib/data";
import { useLocale } from "@/context/locale-context";

export default function Experience() {
  const { locale } = useLocale();

  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">{locale === "sw" ? "Historia ya kazi" : "Professional background"}</p>
        <h1 className="page-heading">{locale === "sw" ? "Uzoefu" : "Experience"}</h1>
        <p>
          {locale === "sw"
            ? "Nafasi katika operesheni za mauzo, uchambuzi wa mikopo, mifumo ya kazi na uhandisi wa programu."
            : "Roles across sales operations, credit analysis, operations and software engineering."}
        </p>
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
