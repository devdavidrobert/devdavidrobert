import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { notes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.map(note => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find(item => item.slug === slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: "/notes/" + slug },
    openGraph: { type: "article", title: note.title, description: note.summary, url: "/notes/" + slug },
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = notes.find(item => item.slug === slug);
  if (!note) notFound();
  return (
    <main className="content-page">
      <article className="note-article">
        <Link className="text-link" href="/notes">← All notes</Link>
        <div className="page-intro mt-8">
          <p className="eyebrow">Field notes</p>
          <h1 className="page-heading">{note.title}</h1>
          <p>{note.summary}</p>
        </div>
        {note.sections.map(section => (
          <section key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p></section>
        ))}
      </article>
    </main>
  );
}
