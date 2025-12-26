import Skills from "@/components/skills";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description: "Discover David Robert's technical expertise: React, Next.js, TypeScript, JavaScript, Python, Node.js, SQL, MongoDB, and data visualization tools including Tableau, Power BI, and Excel.",
  alternates: {
    canonical: "https://www.devdavidrobert.com/skills",
  },
  openGraph: {
    title: "Technical Skills | David Robert",
    description: "Discover David Robert's technical expertise: React, Next.js, TypeScript, JavaScript, Python, Node.js, SQL, MongoDB, and data visualization tools including Tableau, Power BI, and Excel.",
    url: "https://www.devdavidrobert.com/skills",
    type: "website",
  },
};

export default function SkillsPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Skills />
    </main>
  );
}

