import Experience from "@/components/experience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "David Robert's professional experience in sales operations, credit analysis, operations and software engineering.",
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience | David Robert", url: "/experience" },
};

export default function ExperiencePage() {
  return <main><Experience /></main>;
}
