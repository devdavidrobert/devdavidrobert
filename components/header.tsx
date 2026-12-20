"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeSwitch from "./theme-switch";

const navigation = [
  { name: "Work", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Notes", href: "/notes" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)} aria-label="DR. David Robert home">
          <span className="wordmark-symbol" aria-hidden="true">DR.</span>
          <span className="wordmark-name">David Robert</span>
        </Link>
        <nav className={open ? "navigation is-open" : "navigation"} aria-label="Main navigation" id="main-navigation">
          {navigation.map(({ name, href }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
              className={name === "Contact" ? "nav-contact" : undefined}>
              {name}
            </Link>
          ))}
        </nav>
        <div className="nav-controls">
          <ThemeSwitch />
          <button type="button" className="menu-toggle" aria-controls="main-navigation"
            aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
