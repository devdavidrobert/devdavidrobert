"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { copy } from "@/lib/i18n";
import { nowItems, getVerseOfTheDay } from "@/lib/now";
import studioDawnImg from "@/assets/images/studio-nairobi-dawn.jpg";

export default function NowView() {
  const { locale } = useLocale();
  const t = copy[locale].now;
  const verse = getVerseOfTheDay();

  return (
    <main className="content-page">
      <div className="page-intro">
        <p className="eyebrow">
          {t.eyebrow} · {t.updated}
        </p>
        <h1 className="page-heading">{t.heading}</h1>
        <p>{t.intro}</p>
      </div>

      <div className="case-hero-image" style={{ aspectRatio: "16 / 8", marginTop: 0 }}>
        <Image
          src={studioDawnImg}
          alt="Minimalist home music and workspace studio in Nairobi at dawn"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 80vw"
        />
      </div>

      <section className="case-grid" aria-label="Current focus">
        {nowItems.map((item) => (
          <article key={item.label} className="case-block">
            <p className="eyebrow eyebrow-warm">
              {locale === "sw" ? item.labelSw : item.label}
            </p>
            <h2>{item.title}</h2>
            <p>{locale === "sw" ? item.detailSw : item.detail}</p>
            <p
              style={{
                marginTop: "1rem",
                fontFamily: "var(--mono)",
                fontSize: "0.76rem",
                color: "var(--muted)",
              }}
            >
              {item.meta}
            </p>
          </article>
        ))}
      </section>

      <aside className="dashboard-note" style={{ marginTop: "2rem" }}>
        <p className="eyebrow eyebrow-warm" style={{ marginBottom: "0.35rem" }}>
          {copy[locale].bento.verseKicker}
        </p>
        <p style={{ fontFamily: "var(--display)", fontSize: "1.2rem", fontStyle: "italic", color: "var(--ink)" }}>
          “{locale === "sw" ? verse.textSw : verse.text}”
        </p>
        <p style={{ marginTop: "0.45rem", fontFamily: "var(--mono)", fontSize: "0.78rem" }}>
          {verse.reference} ·{" "}
          <Link href={`/music/${verse.albumId}`} className="text-link">
            {verse.trackTitle} →
          </Link>
        </p>
      </aside>
    </main>
  );
}
