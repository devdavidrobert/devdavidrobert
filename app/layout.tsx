import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ThemeContextProvider from "@/context/theme-context";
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
    { media: "(prefers-color-scheme: dark)", color: "#0b1114" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": siteUrl + "/#person",
  name: "David Robert",
  url: siteUrl,
  image: siteUrl + "/assets/aistudio/F1028CD4-9A04-47A7-AEE0-2C8E2D583281_1_105_c_8cf10269.jpeg",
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
      className={`dark ${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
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
