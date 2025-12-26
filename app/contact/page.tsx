import Contact from "@/components/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with David Robert for freelance work, job opportunities, or collaboration. Reach out via email, phone, or social media.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Contact />
    </main>
  );
}

