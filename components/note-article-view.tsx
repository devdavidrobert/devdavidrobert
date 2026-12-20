"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { copy } from "@/lib/i18n";
import type { PortfolioNote } from "@/lib/notes";

export default function NoteArticleView({ note }: { note: PortfolioNote }) {
  const { locale, toggleLocale } = useLocale();
  const t = copy[locale].notes;

  const title = locale === "sw" ? note.titleSw : note.title;
  const summary = locale === "sw" ? note.summarySw : note.summary;
  const sections = locale === "sw" ? note.sectionsSw : note.sections;

  return (
    <main className="content-page">
      <article className="note-article">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          <Link className="text-link" href="/notes">
            ← {t.backToNotes}
          </Link>
          <button type="button" className="control-btn" onClick={toggleLocale}>
            {locale === "en" ? "Soma kwa Kiswahili (SW)" : "Read in English (EN)"}
          </button>
        </div>

        <div className="page-intro" style={{ marginTop: "2rem" }}>
          <p className="eyebrow">
            {note.topic} · {note.date} · {note.readTime}
          </p>
          <h1 className="page-heading">{title}</h1>
          <p>{summary}</p>
        </div>

        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}

        {note.slug === "sales-reporting" && (
          <aside className="dashboard-note" style={{ marginTop: "2.25rem" }}>
            <strong>See it in practice:</strong>{" "}
            <Link className="text-link" href="/data-work">
              Explore the Ask the Data SQL Lab →
            </Link>
          </aside>
        )}
      </article>
    </main>
  );
}
