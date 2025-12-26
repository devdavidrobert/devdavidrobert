import Music from "@/components/music";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Music",
  description: "Explore David Robert's musical journey through his Christian albums and songs inspired by biblical truths.",
  alternates: {
    canonical: "https://www.devdavidrobert.com/music",
  },
  openGraph: {
    title: "Music | David Robert",
    description: "Explore David Robert's musical journey through his Christian albums and songs inspired by biblical truths.",
    url: "https://www.devdavidrobert.com/music",
    type: "website",
  },
};

export default function MusicPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Music />
    </main>
  );
}
