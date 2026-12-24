"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Notes", href: "/notes" },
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

  const isActive = (href: string) => href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(href + "/") || (href === "/about" && pathname.startsWith("/skills"));

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)} aria-label="David Robert, home">
          <span className="brand-mark" aria-hidden="true">DR<span>.</span></span>
          <span>David Robert</span>
        </Link>
        <nav className={open ? "navigation is-open" : "navigation"} aria-label="Main navigation" id="main-navigation">
          {navItems.map(({ name, href }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={isActive(href) ? "page" : undefined}>{name}</Link>
          ))}
        </nav>
        <div className="header-action">
          <Link href="/contact" className="nav-contact" onClick={() => setOpen(false)} aria-current={pathname === "/contact" ? "page" : undefined}>
            Contact <span aria-hidden="true">↗</span>
          </Link>
          <button type="button" className="menu-toggle" aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen((prev) => !prev)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
