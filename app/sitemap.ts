import type { MetadataRoute } from "next";
import { notes } from "@/lib/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.devdavidrobert.com";
  return ["", "/about", "/projects", "/skills", "/experience", "/music", "/certifications", "/contact", "/notes",
    ...notes.map(note => "/notes/" + note.slug)].map(path => ({ url: base + path }));
}
