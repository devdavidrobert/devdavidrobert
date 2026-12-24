import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "devdavidrobert-portfolio",
    name: "David Robert | Software Developer & Data Analyst",
    short_name: "David Robert",
    description:
      "Portfolio of David Robert — Software Developer and Data Analyst based in Nairobi, Kenya.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0b1114",
    theme_color: "#125852",
    lang: "en",
    dir: "ltr",
    icons: [{ src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" }],
  };
}
