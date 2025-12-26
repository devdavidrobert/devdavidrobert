import Projects from "@/components/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore David Robert's portfolio of projects including enterprise websites, web applications, data analytics dashboards, and software solutions built with React, Next.js, TypeScript, and Python.",
  alternates: {
    canonical: "https://www.devdavidrobert.com/projects",
  },
  openGraph: {
    title: "Projects | David Robert Portfolio",
    description: "Explore David Robert's portfolio of projects including enterprise websites, web applications, data analytics dashboards, and software solutions built with React, Next.js, TypeScript, and Python.",
    url: "https://www.devdavidrobert.com/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Projects />
    </main>
  );
}

