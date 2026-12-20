import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NoteArticleView from "@/components/note-article-view";
import { notes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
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
  const note = notes.find((item) => item.slug === slug);
  if (!note) notFound();
  return <NoteArticleView note={note} />;
}
