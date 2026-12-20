"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/context/locale-context";
import { copy } from "@/lib/i18n";

export default function Header() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const t = copy[locale].nav;
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: t.work, href: "/projects" },
    { name: t.lab, href: "/data-work" },
    { name: t.music, href: "/music" },
    { name: t.notes, href: "/notes" },
    { name: t.about, href: "/about" },
  ];

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const isActive = (href: string) => {
    if (pathname === href || pathname.startsWith(href + "/")) return true;
    if (
      href === "/about" &&
      (pathname.startsWith("/experience") || pathname.startsWith("/skills") || pathname.startsWith("/now"))
    ) {
      return true;
    }
    return false;
  };

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
          David Robert
        </Link>

        <nav
          className={open ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
          id="main-navigation"
        >
          {navItems.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>

        <div className="header-action">
          <Link
            href="/contact"
            className="nav-contact"
            onClick={() => setOpen(false)}
          >
            {t.contact}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-controls="main-navigation"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
