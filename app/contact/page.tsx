import Contact from "@/components/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hire David Robert for freelance web development, data analytics consulting, or full-time opportunities. Get in touch via email, phone, or LinkedIn for your next project.",
  alternates: {
    canonical: "https://www.devdavidrobert.com/contact",
  },
  openGraph: {
    title: "Contact David Robert | Hire a Developer",
    description: "Hire David Robert for freelance web development, data analytics consulting, or full-time opportunities. Get in touch via email, phone, or LinkedIn for your next project.",
    url: "https://www.devdavidrobert.com/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Contact />
    </main>
  );
}

