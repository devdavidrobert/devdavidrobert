import type { Metadata } from "next";
import SecretChordPad from "@/components/secret-chord-pad";

export const metadata: Metadata = {
  title: "Dawn Room",
  robots: { index: false, follow: false },
};

export default function SecretPage() {
  return <SecretChordPad />;
}
