"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { useTheme } from "@/context/theme-context";
import { copy } from "@/lib/i18n";
import { triggerCommandPalette } from "./command-palette";

export default function Footer() {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const t = copy[locale].footer;

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>
          © {new Date().getFullYear()} David Robert · {t.tagline}
        </p>

        <div className="footer-links">
          <Link href="/now">{t.now}</Link>
          <Link href="/data-work">{t.lab}</Link>
          <Link href="/experience">{t.experience}</Link>
          <Link href="/skills">{t.skills}</Link>
          <Link href="/music">{t.music}</Link>
          <a href="https://github.com/devdavidrobert" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/david-robert-ny/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>

        <div className="studio-controls-group">
          <button type="button" className="control-btn" onClick={toggleLocale}>
            {locale === "en" ? "Kiswahili" : "English"}
          </button>
          <button type="button" className="control-btn" onClick={toggleTheme}>
            {theme === "dark" ? "Dawn mode" : "Night studio"}
          </button>
          <button type="button" className="control-btn" onClick={triggerCommandPalette}>
            <span>Jump</span>
            <span className="control-kbd">⌘K</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
