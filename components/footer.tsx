"use client";

import Link from "next/link";
import { useTheme } from "@/context/theme-context";

export default function Footer() {
  const { theme, toggleTheme } = useTheme();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} David Robert · Nairobi, Kenya</p>

        <div className="footer-links">
          <Link href="/projects">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/notes">Notes</Link>
          <a
            href="https://github.com/devdavidrobert"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/david-robert-ny/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <button type="button" className="control-btn" onClick={toggleTheme}>
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </footer>
  );
}
