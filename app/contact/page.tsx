import Contact from "@/components/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact David Robert about web development, data analysis and career opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | David Robert", url: "/contact" },
};

export default function ContactPage() {
  return <main><Contact /></main>;
}
