import Projects from "@/components/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore David Robert's portfolio of projects including web applications, data analytics dashboards, and software solutions built with React, Next.js, Python, and more.",
};

export default function ProjectsPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Projects />
    </main>
  );
}

