import Link from "next/link";
import type { PortfolioNote } from "@/lib/notes";

export default function NoteArticleView({ note }: { note: PortfolioNote }) {
  return (
    <main className="content-page">
      <article className="note-article">
        <Link className="text-link" href="/notes">
          ← All notes
        </Link>

        <div className="page-intro note-article-intro">
          <p className="eyebrow">
            {note.topic} · {note.date} · {note.readTime}
          </p>
          <h1 className="page-heading">{note.title}</h1>
          <p>{note.summary}</p>
        </div>

        {note.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
