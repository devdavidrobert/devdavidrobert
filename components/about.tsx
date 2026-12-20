"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { copy } from "@/lib/i18n";
import davidPortraitImg from "@/assets/images/david-robert.jpg";

export default function About() {
  const { locale } = useLocale();
  const t = copy[locale].about;

  return (
    <div className="content-page">
      <div className="about-layout">
        <div>
          <div className="page-intro">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="page-heading">{t.heading}</h1>
            <p>{t.lead}</p>
          </div>
          <div className="about-copy">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
            <p>{t.p3}</p>
            <div className="hero-actions">
              <Link className="button-primary" href="/projects">
                {copy[locale].hero.primaryCta} →
              </Link>
              <Link className="button-secondary" href="/music">
                {copy[locale].nav.music} →
              </Link>
              <Link className="button-secondary" href="/now">
                {t.nowLink} →
              </Link>
            </div>
          </div>
        </div>
        <div className="about-portrait-wrap">
          <Image
            src={davidPortraitImg}
            alt="Portrait of David Robert"
            sizes="(max-width: 850px) 70vw, 30vw"
            className="about-portrait"
            priority
          />
        </div>
      </div>

      <section className="about-sublinks" aria-label={locale === "sw" ? "Historia na ujuzi" : "Background and practice"}>
        <div className="practice-grid">
          <article className="practice-card">
            <p className="eyebrow">{locale === "sw" ? "Historia" : "Background"}</p>
            <h2>{copy[locale].footer.experience}</h2>
            <p>
              {locale === "sw"
                ? "Kazi za uendeshaji wa mauzo, uchambuzi wa mauzo, uchambuzi wa mikopo, mifumo ya kazi, na usimamizi wa maduka."
                : "Roles spanning sales operations, sales analysis, credit analysis, systems design, and retail management."}
            </p>
            <p className="practice-evidence">
              <Link className="text-link" href="/experience">
                {t.experienceLink} →
              </Link>
            </p>
          </article>
          <article className="practice-card">
            <p className="eyebrow">{locale === "sw" ? "Vitendo" : "Practice"}</p>
            <h2>{copy[locale].footer.skills}</h2>
            <p>
              {locale === "sw"
                ? "Jinsi uhandisi wa wavuti, miingiliano shirikishi, na ripoti za mauzo zinavyokutana katika kazi halisi."
                : "How web engineering, interactive interfaces, and commercial reporting come together across real work."}
            </p>
            <p className="practice-evidence">
              <Link className="text-link" href="/skills">
                {t.skillsLink} →
              </Link>
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
