import type { MetadataRoute } from "next";
import { notes } from "@/lib/notes";
import { caseStudies } from "@/lib/case-studies";
import { albums } from "@/lib/music";

const lastModified = new Date("2026-12-20");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.devdavidrobert.com";
  return [
    "",
    "/about",
    "/now",
    "/projects",
    ...Object.values(caseStudies).map((c) => "/projects/" + c.slug),
    "/data-work",
    "/skills",
    "/experience",
    "/music",
    ...albums.map((a) => "/music/" + a.id),
    "/contact",
    "/notes",
    ...notes.map((note) => "/notes/" + note.slug),
  ].map((path) => ({
    url: base + path,
    lastModified,
  }));
}
