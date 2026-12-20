"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { notes } from "@/lib/notes";
import { copy } from "@/lib/i18n";

export default function NotesView() {
  const { locale, toggleLocale } = useLocale();
  const t = copy[locale].notes;

  return (
    <main className="content-page">
      <div className="page-intro">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          <p className="eyebrow">{t.eyebrow}</p>
          <button type="button" className="control-btn" onClick={toggleLocale}>
            {locale === "en" ? "Soma kwa Kiswahili (SW)" : "Read in English (EN)"}
          </button>
        </div>
        <h1 className="page-heading">{t.heading}</h1>
        <p>{t.intro}</p>
      </div>

      <div className="notes-grid">
        {notes.map((note) => (
          <article className="note-card" key={note.slug}>
            <div className="bento-meta">
              <span>{note.topic}</span>
              <span aria-hidden="true">·</span>
              <span>{note.date}</span>
              <span aria-hidden="true">·</span>
              <span>{note.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{t.langBadge}</span>
            </div>
            <h2>
              <Link
                href={`/notes/${note.slug}`}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {locale === "sw" ? note.titleSw : note.title}
              </Link>
            </h2>
            <p>{locale === "sw" ? note.summarySw : note.summary}</p>
            <p className="practice-evidence">
              <Link className="text-link" href={`/notes/${note.slug}`}>
                {t.readNote} →
              </Link>
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
