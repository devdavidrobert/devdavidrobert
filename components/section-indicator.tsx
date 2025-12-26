"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Section {
  id: string;
  label: string;
  element: HTMLElement;
}

export default function SectionIndicator() {
  const [sections, setSections] = useState<Section[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Discover sections on the page
  const discoverSections = useCallback(() => {
    const sectionElements = document.querySelectorAll("section[id]");
    const discovered: Section[] = [];

    sectionElements.forEach((el) => {
      const id = el.getAttribute("id");
      if (id) {
        // Get label from data attribute or heading
        const dataLabel = el.getAttribute("data-section-label");
        const heading = el.querySelector("h1, h2, h3");
        const label = dataLabel || heading?.textContent?.trim() || id;

        discovered.push({
          id,
          label,
          element: el as HTMLElement,
        });
      }
    });

    setSections(discovered);
    setIsVisible(discovered.length > 1);
  }, []);

  // Track which section is in view
  useEffect(() => {
    discoverSections();

    // Re-discover on route changes or dynamic content
    const observer = new MutationObserver(() => {
      discoverSections();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [discoverSections]);

  // Intersection observer to track active section
  useEffect(() => {
    if (sections.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = sections.findIndex(
            (s) => s.id === entry.target.getAttribute("id")
          );
          if (index !== -1) {
            setActiveIndex(index);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      observer.observe(section.element);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Scroll to section
  const scrollToSection = (index: number) => {
    const section = sections[index];
    if (section) {
      section.element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  if (!isVisible) return null;

  return (
    <motion.nav
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="fixed left-4 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3"
      aria-label="Page sections"
    >
      {/* Progress line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700 -z-10" />
      
      {/* Active progress indicator */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-px bg-primary-500 -z-10 origin-top"
        initial={{ scaleY: 0 }}
        animate={{ 
          scaleY: sections.length > 1 ? (activeIndex + 1) / sections.length : 1 
        }}
        style={{ 
          height: "100%",
          transformOrigin: "top"
        }}
        transition={{ duration: 0.3 }}
      />

      {sections.map((section, index) => (
        <div key={section.id} className="relative group">
          {/* Dot indicator */}
          <motion.button
            onClick={() => scrollToSection(index)}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`relative w-3 h-3 rounded-full transition-all duration-300 cursor-pointer
              ${
                index === activeIndex
                  ? "bg-primary-500 scale-125 shadow-lg shadow-primary-500/30"
                  : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 hover:scale-110"
              }
            `}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Go to ${section.label}`}
            aria-current={index === activeIndex ? "true" : undefined}
          >
            {/* Active ring animation */}
            {index === activeIndex && (
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-primary-500"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
          </motion.button>

          {/* Label tooltip */}
          <AnimatePresence>
            {hoveredIndex === index && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap"
              >
                <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs font-medium px-3 py-1.5 rounded-md shadow-lg">
                  {section.label}
                  {/* Arrow */}
                  <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900 dark:border-r-gray-100" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      {/* Section counter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-2 text-[10px] font-mono text-gray-400 dark:text-gray-500"
      >
        {activeIndex + 1}/{sections.length}
      </motion.div>
    </motion.nav>
  );
}

