import Certifications from "@/components/certifications";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications",
  description: "View David Robert's professional certifications: AWS Cloud Practitioner, Microsoft Azure, Meta React Developer, Google Analytics, DataCamp Data Analyst credentials, and more.",
  alternates: {
    canonical: "https://www.devdavidrobert.com/certifications",
  },
  openGraph: {
    title: "Professional Certifications | David Robert",
    description: "View David Robert's professional certifications: AWS Cloud Practitioner, Microsoft Azure, Meta React Developer, Google Analytics, DataCamp Data Analyst credentials, and more.",
    url: "https://www.devdavidrobert.com/certifications",
    type: "website",
  },
};

export default function CertificationsPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Certifications />
    </main>
  );
}

