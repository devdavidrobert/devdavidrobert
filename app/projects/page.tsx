import Projects from "@/components/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies of David Robert's web development projects, from corporate websites to interactive applications.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects | David Robert", url: "/projects" },
};

export default function ProjectsPage() {
  return <main><Projects /></main>;
}
