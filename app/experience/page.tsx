import Experience from "@/components/experience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "View David Robert's professional journey: Sales Analyst at Kenafric Industries, Credit Analyst at Bboxx, Systems & Process Officer, and Software Engineering education at ALX Africa.",
  alternates: {
    canonical: "https://www.devdavidrobert.com/experience",
  },
  openGraph: {
    title: "Professional Experience | David Robert",
    description: "View David Robert's professional journey: Sales Analyst at Kenafric Industries, Credit Analyst at Bboxx, Systems & Process Officer, and Software Engineering education at ALX Africa.",
    url: "https://www.devdavidrobert.com/experience",
    type: "website",
  },
};

export default function ExperiencePage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Experience />
    </main>
  );
}

