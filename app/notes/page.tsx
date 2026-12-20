import Link from "next/link";
import type { Metadata } from "next";
import { notes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short notes on web development, interactive projects and data analysis.",
  alternates: { canonical: "/notes" },
  openGraph: { title: "Notes | David Robert", url: "/notes" },
};

export default function NotesPage() {
  return (
    <main className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Writing</p>
        <h1 className="page-heading">Field notes</h1>
        <p>Short observations from building web experiences and working with data.</p>
      </div>
      <div className="notes-grid">
        {notes.map(note => (
          <article className="note-card" key={note.slug}>
            <h2><Link href={"/notes/" + note.slug}>{note.title}</Link></h2>
            <p>{note.summary}</p>
            <p className="practice-evidence"><Link className="text-link" href={"/notes/" + note.slug}>Read note →</Link></p>
          </article>
        ))}
      </div>
    </main>
  );
}
