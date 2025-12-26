import { useInView } from "react-intersection-observer";
import type { SectionName } from "./types";

// Simplified hook - now just returns the ref for intersection animations
// Active section is determined by the current route via usePathname
export function useSectionInView(sectionName: SectionName, threshold = 0.75) {
  const { ref, inView } = useInView({
    threshold,
  });

  return {
    ref,
    inView,
  };
}
