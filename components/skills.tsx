"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";

const practices = [
  {
    title: "Build responsive websites",
    titleSw: "Kujenga tovuti zinazofaa kila skrini",
    description:
      "Use React, Next.js, TypeScript and Tailwind CSS to organize service and product information across screen sizes.",
    descriptionSw:
      "Kutumia React, Next.js, TypeScript na Tailwind CSS kupanga taarifa za huduma na bidhaa kwa simu na kompyuta.",
    evidence: "Gryntor Technologies",
    href: "/projects/gryntor-technologies",
  },
  {
    title: "Create interactive experiences",
    titleSw: "Kuunda mifumo shirikishi",
    description:
      "Use React and TypeScript for interactive flows, including a promotional spin wheel and trivia application.",
    descriptionSw:
      "Kutumia React na TypeScript kujenga michezo ya kampeni na mtiririko shirikishi wa watumiaji.",
    evidence: "Steam Energy Spin & Win Quiz",
    href: "/projects/steam-energy-quiz",
  },
  {
    title: "Publish multilingual content",
    titleSw: "Kuchapisha maudhui ya lugha mbili",
    description:
      "Build responsive video interfaces with language selection and integrated playback.",
    descriptionSw:
      "Kujenga mifumo ya video yenye uchaguzi rahisi kati ya Kiingereza na Kiswahili.",
    evidence: "KBBL Educational Video Platform",
    href: "/projects/kbbl-video-platform",
  },
  {
    title: "Analyze sales performance",
    titleSw: "Kuchambua utendaji wa mauzo",
    description:
      "Compile sales data, monitor target-vs-actual variance, channel mix, and trends to support commercial decisions.",
    descriptionSw:
      "Kukusanya data ya mauzo, kufuatilia tofauti dhidi ya malengo, na kuelekeza maamuzi ya kibiashara.",
    evidence: "Interactive Mini SQL Lab",
    href: "/data-work",
  },
];

export default function Skills() {
  const { locale } = useLocale();

  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">{locale === "sw" ? "Vitendo" : "Practice"}</p>
        <h1 className="page-heading">{locale === "sw" ? "Ujuzi katika matumizi" : "Skills in use"}</h1>
        <p>
          {locale === "sw"
            ? "Jinsi ninavyotumia ujuzi wa uhandisi wa programu na uchambuzi wa data kwenye miradi halisi."
            : "Explore how I apply development and analysis skills to projects and professional work."}
        </p>
      </div>
      <div className="practice-grid">
        {practices.map((item) => (
          <article className="practice-card" key={item.title}>
            <h2>{locale === "sw" ? item.titleSw : item.title}</h2>
            <p>{locale === "sw" ? item.descriptionSw : item.description}</p>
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
