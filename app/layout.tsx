import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ThemeContextProvider from "@/context/theme-context";
import "./globals.css";

const fraunces = localFont({
  src: "../assets/fonts/fraunces-latin.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

const plusJakarta = localFont({
  src: "../assets/fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-sans",
  weight: "200 800",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../assets/fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

const siteUrl = "https://www.devdavidrobert.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "David Robert — Software Developer & Data Analyst",
    template: "%s | David Robert",
  },
  description:
    "Personal portfolio of David Robert, a Software Developer and Data Analyst based in Nairobi, Kenya.",
  authors: [{ name: "David Robert", url: siteUrl }],
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "David Robert",
    title: "David Robert — Software Developer & Data Analyst",
    description:
      "Web development projects, case studies, and sales operations analytics from Nairobi, Kenya.",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Robert — Software Developer & Data Analyst",
    description:
      "Web development projects, case studies, and sales operations analytics from Nairobi, Kenya.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#151a2e" },
    { media: "(prefers-color-scheme: light)", color: "#f7f5ef" },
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
    "Software Developer and Data Analyst working as a Sales Operations Coordinator in Nairobi, Kenya.",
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
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <ThemeContextProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Header />
          <div id="main-content">{children}</div>
          <Footer />
        </ThemeContextProvider>
      </body>
    </html>
  );
}
