import Link from "next/link";
import { notes } from "@/lib/notes";

export default function NotesView() {
  return (
    <main className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Writing</p>
        <h1 className="page-heading">Notes</h1>
        <p>Practical notes on sales reporting and turning commercial data into clear decisions.</p>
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
            </div>
            <h2>
              <Link href={`/notes/${note.slug}`} className="card-heading-link">
                {note.title}
              </Link>
            </h2>
            <p>{note.summary}</p>
            <p className="practice-evidence">
              <Link className="text-link" href={`/notes/${note.slug}`}>
                Read note →
              </Link>
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
