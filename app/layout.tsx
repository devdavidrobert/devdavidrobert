import Header from "@/components/header";
import "./globals.css";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import CustomCursor from "@/components/custom-cursor";
import ScrollProgress from "@/components/scroll-progress";
import type { Metadata, Viewport } from "next";

const siteUrl = "https://davidrobert.dev";
const siteName = "David Robert | Data Analyst & Software Developer";
const siteDescription = "David Robert is a Data Analyst and Software Developer based in Nairobi, Kenya with 3+ years of experience. Specializing in React, Next.js, Python, and data analytics. Available for freelance work and full-time opportunities.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | David Robert",
  },
  description: siteDescription,
  keywords: [
    "David Robert",
    "Data Analyst",
    "Software Developer",
    "React Developer",
    "Next.js Developer",
    "Full Stack Developer",
    "Python Developer",
    "Web Developer",
    "Nairobi",
    "Kenya",
    "Portfolio",
    "Freelance Developer",
    "TypeScript",
    "JavaScript",
    "Frontend Developer",
    "Backend Developer",
  ],
  authors: [{ name: "David Robert", url: siteUrl }],
  creator: "David Robert",
  publisher: "David Robert",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteName,
    title: siteName,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/images/portfolio-screenshot.png`,
        width: 1200,
        height: 630,
        alt: "David Robert - Data Analyst & Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [`${siteUrl}/images/portfolio-screenshot.png`],
    creator: "@devdavidrobert",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafb" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// JSON-LD structured data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "David Robert",
  url: siteUrl,
  image: `${siteUrl}/images/david-robert.jpg`,
  sameAs: [
    "https://www.linkedin.com/in/david-robert-ny/",
    "https://github.com/devdavidrobert",
  ],
  jobTitle: ["Data Analyst", "Software Developer"],
  worksFor: {
    "@type": "Organization",
    name: "Kenafric Industries Ltd",
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "University of Nairobi",
    },
    {
      "@type": "EducationalOrganization",
      name: "Holberton School (ALX Africa)",
    },
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Python",
    "Data Analysis",
    "SQL",
    "Node.js",
    "Web Development",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "Kenya",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="bg-gray-50 text-gray-950 relative pt-28 sm:pt-36 dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90"
      >
        <div className="bg-[#fbe2e3] absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
        <div className="bg-[#dbd7fb] absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div>

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <ScrollProgress />
            <Header />
            {children}
            <Footer />

            <Toaster position="top-right" />
            <ThemeSwitch />
            <CustomCursor />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
