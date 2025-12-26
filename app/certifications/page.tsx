import Certifications from "@/components/certifications";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications",
  description: "View David Robert's professional certifications including AWS, Microsoft, Meta, and DataCamp credentials in cloud computing, data analysis, and React development.",
};

export default function CertificationsPage() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
      <Certifications />
    </main>
  );
}

