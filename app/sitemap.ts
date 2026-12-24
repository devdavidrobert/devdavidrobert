import type { MetadataRoute } from "next";
import { notes } from "@/lib/notes";
import { caseStudies } from "@/lib/case-studies";

const lastModified = new Date("2026-12-24");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.devdavidrobert.com";
  return [
    "",
    "/about",
    "/projects",
    ...Object.values(caseStudies).map((c) => "/projects/" + c.slug),
    "/skills",
    "/experience",
    "/notes",
    ...notes.map((note) => "/notes/" + note.slug),
    "/contact",
  ].map((path) => ({
    url: base + path,
    lastModified,
  }));
}
