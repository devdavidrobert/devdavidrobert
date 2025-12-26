import About from "@/components/about";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about David Robert - a Data Analyst and Full-Stack Developer based in Nairobi, Kenya with 4+ years of experience in React, Next.js, TypeScript, Python, and data analytics.",
  alternates: {
    canonical: "https://www.devdavidrobert.com/about",
  },
  openGraph: {
    title: "About David Robert | Data Analyst & Full-Stack Developer",
    description: "Learn more about David Robert - a Data Analyst and Full-Stack Developer based in Nairobi, Kenya with 4+ years of experience in React, Next.js, TypeScript, Python, and data analytics.",
    url: "https://www.devdavidrobert.com/about",
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <About />
    </main>
  );
}

