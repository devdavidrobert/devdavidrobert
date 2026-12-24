import type { Metadata } from "next";
import NotesView from "@/components/notes-view";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short notes on web development, interactive projects, and sales data analysis.",
  alternates: { canonical: "/notes" },
  openGraph: { title: "Notes | David Robert", url: "/notes" },
};

export default function NotesPage() {
  return <NotesView />;
}
