import About from "@/components/about";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Meet David Robert, a Sales Operations Coordinator, software developer, and data analyst based in Nairobi.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About David Robert", url: "/about" },
};

export default function AboutPage() {
  return <main><About /></main>;
}
