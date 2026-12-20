"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export default function SectionViews() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const section = (entry.target as HTMLElement).dataset.analyticsSection;
        if (section) track("Portfolio section viewed", { section });
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });
    document.querySelectorAll("[data-analytics-section]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
