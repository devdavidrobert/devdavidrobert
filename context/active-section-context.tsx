"use client";

import type { SectionName } from "@/lib/types";
import { links } from "@/lib/data";
import React, { createContext, useContext, useMemo } from "react";
import { usePathname } from "next/navigation";

type ActiveSectionContextProviderProps = {
  children: React.ReactNode;
};

type ActiveSectionContextType = {
  activeSection: SectionName;
};

export const ActiveSectionContext =
  createContext<ActiveSectionContextType | null>(null);

// Map paths to section names
const pathToSection: Record<string, SectionName> = links.reduce(
  (acc, link) => {
    acc[link.href] = link.name;
    return acc;
  },
  {} as Record<string, SectionName>
);

export default function ActiveSectionContextProvider({
  children,
}: ActiveSectionContextProviderProps) {
  const pathname = usePathname();
  
  const activeSection = useMemo(() => {
    // Normalize pathname by removing trailing slash (except for root "/")
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    return pathToSection[normalizedPath] || "Home";
  }, [pathname]);

  return (
    <ActiveSectionContext.Provider
      value={{
        activeSection,
      }}
    >
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSectionContext() {
  const context = useContext(ActiveSectionContext);

  if (context === null) {
    throw new Error(
      "useActiveSectionContext must be used within an ActiveSectionContextProvider"
    );
  }

  return context;
}
