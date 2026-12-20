import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Header from "@/components/header";
import Footer from "@/components/footer";
import BottomPlayer from "@/components/bottom-player";
import CommandPalette from "@/components/command-palette";
import KonamiListener from "@/components/konami-listener";
import MotionProvider from "@/components/motion-provider";
import ActiveSectionContextProvider from "@/context/active-section-context";
import ThemeContextProvider from "@/context/theme-context";
import { LocaleProvider } from "@/context/locale-context";
import { MusicProvider } from "@/context/music-context";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = "https://www.devdavidrobert.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "David Robert — From Shadows to Light",
    template: "%s | David Robert",
  },
  description:
    "David Robert is a Software Developer, Data Analyst, and worship music artist based in Nairobi, Kenya.",
  authors: [{ name: "David Robert", url: siteUrl }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "David Robert",
    title: "David Robert — From Shadows to Light",
    description:
      "Software engineering, data analytics, and worship music from Nairobi, Kenya.",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Robert — From Shadows to Light",
    description:
      "Software engineering, data analytics, and worship music from Nairobi, Kenya.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060e11" },
    { media: "(prefers-color-scheme: light)", color: "#f6f3ed" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": siteUrl + "/#person",
  name: "David Robert",
  url: siteUrl,
  image: siteUrl + "/images/david-robert.jpg",
  jobTitle: "Software Developer & Data Analyst",
  description:
    "Software Developer, Data Analyst, and music artist working as a Sales Operations Coordinator in Nairobi, Kenya.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  sameAs: [
    "https://github.com/devdavidrobert",
    "https://www.linkedin.com/in/david-robert-ny/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <div className="ambient-sky" aria-hidden="true">
          <div className="ambient-night" />
          <div className="ambient-dawn" />
        </div>
        <ThemeContextProvider>
          <LocaleProvider>
            <MotionProvider>
              <ActiveSectionContextProvider>
                <MusicProvider>
                  <a className="skip-link" href="#main-content">
                    Skip to content
                  </a>
                  <Header />
                  <div id="main-content">{children}</div>
                  <Footer />
                  <BottomPlayer />
                  <CommandPalette />
                  <KonamiListener />
                  <Toaster
                    position="bottom-center"
                    toastOptions={{
                      style: {
                        borderRadius: "0.75rem",
                        border: "1px solid var(--line-strong)",
                        background: "var(--surface-elevated)",
                        color: "var(--ink)",
                        fontSize: "0.88rem",
                      },
                    }}
                  />
                </MusicProvider>
              </ActiveSectionContextProvider>
            </MotionProvider>
          </LocaleProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
