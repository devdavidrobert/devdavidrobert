import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "react-hot-toast";
import Header from "@/components/header";
import Footer from "@/components/footer";
import BottomPlayer from "@/components/bottom-player";
import MotionProvider from "@/components/motion-provider";
import ActiveSectionContextProvider from "@/context/active-section-context";
import ThemeContextProvider from "@/context/theme-context";
import { MusicProvider } from "@/context/music-context";
import "./globals.css";

const siteUrl = "https://www.devdavidrobert.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "David Robert | Software Developer & Data Analyst",
    template: "%s | David Robert",
  },
  description: "David Robert builds web experiences and turns data into useful insights for teams in Nairobi and beyond.",
  authors: [{ name: "David Robert", url: siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "David Robert",
    title: "David Robert | Software Developer & Data Analyst",
    description: "Web development and data analysis for teams in Nairobi and beyond.",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Robert | Software Developer & Data Analyst",
    description: "Web development and data analysis for teams in Nairobi and beyond.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3eb" },
    { media: "(prefers-color-scheme: dark)", color: "#101d22" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": siteUrl + "/#person",
  name: "David Robert",
  url: siteUrl,
  image: siteUrl + "/images/david-robert.jpg",
  jobTitle: ["Software Developer", "Data Analyst"],
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  sameAs: [
    "https://github.com/devdavidrobert",
    "https://www.linkedin.com/in/david-robert-ny/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <ThemeContextProvider>
          <MotionProvider>
            <ActiveSectionContextProvider>
              <MusicProvider>
                <a className="skip-link" href="#main-content">Skip to content</a>
                <Header />
                <div id="main-content">{children}</div>
                <Footer />
                <BottomPlayer />
                <Toaster position="top-right" />
                <Analytics />
              </MusicProvider>
            </ActiveSectionContextProvider>
          </MotionProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
