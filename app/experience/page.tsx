import Experience from "@/components/experience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "View David Robert's professional experience as a Sales Analyst, Credit Analyst, and Systems Officer, along with his software engineering education at ALX Africa.",
};

export default function ExperiencePage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Experience />
    </main>
  );
}

