import type { Metadata } from "next";
import NowView from "@/components/now-view";

export const metadata: Metadata = {
  title: "Now",
  description: "What David Robert is currently building, reading, and listening to in Nairobi.",
  alternates: { canonical: "/now" },
};

export default function NowPage() {
  return <NowView />;
}
