import Skills from "@/components/skills";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description: "Discover David Robert's technical skills including React, Next.js, TypeScript, Python, SQL, and proficiency in data analysis tools like Tableau and Power BI.",
};

export default function SkillsPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Skills />
    </main>
  );
}

