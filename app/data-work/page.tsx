import type { Metadata } from "next";
import SqlLab from "@/components/sql-lab";

export const metadata: Metadata = {
  title: "Lab — Ask the Data",
  description:
    "Run live SQL queries directly in the browser on an illustrative East African beverage sales dataset and explore interactive dashboards.",
  alternates: { canonical: "/data-work" },
  openGraph: {
    title: "Data Lab | David Robert",
    description:
      "Interactive SQL query lab and regional sales reporting dashboard.",
    url: "/data-work",
  },
};

export default function DataWorkPage() {
  return (
    <main>
      <SqlLab />
    </main>
  );
}
