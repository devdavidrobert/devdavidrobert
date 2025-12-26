import Intro from "@/components/intro";
import SectionDivider from "@/components/section-divider";
import QuickLinks from "@/components/quick-links";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden">
      <Intro />
      <SectionDivider />
      <QuickLinks />
    </main>
  );
}
