import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "devdavidrobert-portfolio",
    name: "David Robert | Software Developer & Data Analyst",
    short_name: "David Robert",
    description:
      "Portfolio of David Robert — Software Developer, Data Analyst, and worship music artist based in Nairobi, Kenya.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#071417",
    theme_color: "#145e58",
    orientation: "portrait-primary",
    lang: "en",
    dir: "ltr",
    icons: [
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { src: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { src: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
