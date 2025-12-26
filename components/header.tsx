"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";
import { HiMenu, HiX } from "react-icons/hi";

export default function Header() {
  const { activeSection } = useActiveSectionContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="z-[999] relative">
      {/* Desktop Navigation Background */}
      <motion.div
        className={`hidden sm:block fixed top-6 left-1/2 h-[3.25rem] rounded-full border border-white border-opacity-40 bg-white bg-opacity-80 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] dark:bg-gray-950 dark:border-black/40 dark:bg-opacity-75 ${links.length <= 6 ? 'w-[36rem]' : links.length <= 7 ? 'w-[42rem]' : 'w-[48rem]'}`}
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
      ></motion.div>

      {/* Mobile Navigation Background */}
      <motion.div
        className="sm:hidden fixed top-0 left-0 right-0 h-16 border-b border-white border-opacity-40 bg-white bg-opacity-80 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] dark:bg-gray-950 dark:border-black/40 dark:bg-opacity-75"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      ></motion.div>

      {/* Mobile Header Bar */}
      <div className="sm:hidden fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-4 z-[1000]">
        <Link href="/" className="font-display font-bold text-lg text-gray-900 dark:text-white">
          DR
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <HiX className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          ) : (
            <HiMenu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="sm:hidden fixed inset-0 bg-white dark:bg-gray-900 z-[999] pt-20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col items-center gap-2 p-4">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="w-full"
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={clsx(
                      "flex items-center justify-center w-full py-4 px-6 rounded-xl text-lg font-display font-medium transition-all duration-300",
                      {
                        "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400":
                          activeSection === link.name,
                        "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800":
                          activeSection !== link.name,
                      }
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Navigation */}
      <nav className="hidden sm:flex fixed top-[1.7rem] left-1/2 h-[initial] -translate-x-1/2 py-0">
        <ul className={`flex items-center justify-center text-[0.9rem] font-display font-medium text-gray-500 ${links.length <= 6 ? 'gap-6' : links.length <= 7 ? 'gap-5' : 'gap-4'} flex-nowrap`}>
          {links.map((link) => (
            <motion.li
              className="h-3/4 flex items-center justify-center relative"
              key={link.href}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <Link
                className={clsx(
                  `flex w-full items-center justify-center ${links.length <= 6 ? 'px-4' : links.length <= 7 ? 'px-3' : 'px-2'} py-3 hover:text-primary-600 transition-colors duration-300 dark:text-gray-400 dark:hover:text-primary-400 tracking-wide text-[0.9rem]`,
                  {
                    "text-primary-700 dark:text-primary-400 font-semibold":
                      activeSection === link.name,
                  }
                )}
                href={link.href}
              >
                {link.name}

                {link.name === activeSection && (
                  <motion.span
                    className="bg-primary-50 rounded-full absolute inset-0 -z-10 dark:bg-primary-900/20"
                    layoutId="activeSection"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  ></motion.span>
                )}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
