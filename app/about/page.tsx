import About from "@/components/about";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about David Robert - a Data Analyst and Software Developer based in Nairobi, Kenya with expertise in React, Next.js, Python, and data analytics.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <About />
    </main>
  );
}

