import Skills from "@/components/skills";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills in use",
  description: "See how David Robert applies web development and data analysis skills in projects and professional work.",
  alternates: { canonical: "/skills" },
  openGraph: { title: "Skills in use | David Robert", url: "/skills" },
};

export default function SkillsPage() {
  return <main><Skills /></main>;
}
