import Header from "@/components/header";
import "./globals.css";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { MusicProvider } from "@/context/music-context";
import BottomPlayer from "@/components/bottom-player";
import { Toaster } from "react-hot-toast";
import CustomCursor from "@/components/custom-cursor";
import ScrollProgress from "@/components/scroll-progress";
import SectionIndicator from "@/components/section-indicator";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";

const siteUrl = "https://www.devdavidrobert.com";
const siteName = "David Robert | Data Analyst & Full-Stack Developer";
const siteDescription = "David Robert is a Data Analyst, Full-Stack Developer, and Christian Music Artist based in Nairobi, Kenya with 4+ years of experience. Expert in React, Next.js, TypeScript, Python, and data analytics. Features original Christian music albums inspired by biblical truths. Open for freelance projects, consulting, and full-time opportunities.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | David Robert",
  },
  description: siteDescription,
  keywords: [
    "David Robert",
    "devdavidrobert",
    "Data Analyst Kenya",
    "Full Stack Developer Kenya",
    "Software Developer Nairobi",
    "React Developer Kenya",
    "Next.js Developer",
    "Python Developer Kenya",
    "Web Developer Nairobi",
    "TypeScript Developer",
    "JavaScript Developer",
    "Frontend Developer Kenya",
    "Backend Developer",
    "Freelance Developer Kenya",
    "Data Analytics Expert",
    "Power BI Developer",
    "Tableau Developer",
    "SQL Developer Kenya",
    "Portfolio Website",
    "Hire Developer Kenya",
    "Christian Music Artist",
    "Christian Music Kenya",
    "Gospel Music Nairobi",
    "Worship Music",
    "Christian Albums",
    "Biblical Music",
    "Faith Based Music",
    "Christian Songs",
    "Worship Songs Kenya",
    "Music Ministry",
    "Praise and Worship",
    "Pianist Kenya",
    "Bassist Nairobi",
    "Music Producer Kenya",
    "Logic Pro Producer",
    "MainStage Artist",
    "Worship Music Producer",
    "Christian Music Production",
    "Piano Worship Music",
    "Bass Player Kenya",
    "Music Ministry Kenya",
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
        url: `${siteUrl}/images/og-image.png`,
        secureUrl: `${siteUrl}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: "David Robert - Data Analyst & Full-Stack Developer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [`${siteUrl}/images/og-image.png`],
    creator: "@devdavidrobert",
    site: "@devdavidrobert",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
  verification: {
    google: "your-google-site-verification-code", // Add your Google Search Console verification code
  },
  other: {
    "google-site-verification": "your-google-site-verification-code", // Alternative Google verification
  },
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

// JSON-LD structured data for SEO - Person schema
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "David Robert",
  givenName: "David",
  familyName: "Robert",
  url: siteUrl,
  telephone: "+254708999688",
  image: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/david-robert.jpg`,
    width: 400,
    height: 400,
  },
  sameAs: [
    "https://www.linkedin.com/in/david-robert-ny/",
    "https://github.com/devdavidrobert",
    "https://twitter.com/devdavidrobert",
  ],
  jobTitle: ["Sales Analyst", "Data Analyst", "Full-Stack Developer"],
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Data Analyst",
      occupationLocation: {
        "@type": "City",
        name: "Nairobi",
        addressCountry: "KE"
      }
    },
    {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      occupationLocation: {
        "@type": "City",
        name: "Nairobi",
        addressCountry: "KE"
      }
    },
    {
      "@type": "Occupation",
      name: "Christian Music Artist",
      occupationLocation: {
        "@type": "City",
        name: "Nairobi",
        addressCountry: "KE"
      }
    }
  ],
  worksFor: {
    "@type": "Organization",
    name: "Kenafric Industries Ltd",
    url: "https://www.kenafric.com",
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "University of Nairobi",
    },
    {
      "@type": "EducationalOrganization",
      name: "ALX",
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
    "Power BI",
    "Tableau",
    "MongoDB",
    "PostgreSQL",
    "Christian Music",
    "Music Production",
    "Songwriting",
    "Worship Music",
    "Gospel Music",
    "Piano",
    "Bass Guitar",
    "Logic Pro",
    "MainStage",
    "Music Ministry",
    "Biblical Inspiration",
    "Audio Production",
    "Music Arrangement",
    "Worship Leader",
    "Christian Artist",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  nationality: {
    "@type": "Country",
    name: "Kenya",
  },
};

// JSON-LD structured data for SEO - WebSite schema
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  description: siteDescription,
  publisher: {
    "@id": `${siteUrl}/#person`,
  },
  inLanguage: "en-US",
};

// JSON-LD structured data for SEO - ProfilePage schema
const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profilepage`,
  url: siteUrl,
  name: siteName,
  description: siteDescription,
  mainEntity: {
    "@id": `${siteUrl}/#person`,
  },
  isPartOf: {
    "@id": `${siteUrl}/#website`,
  },
};

const jsonLdArray = [personJsonLd, websiteJsonLd, profilePageJsonLd];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Performance optimizations */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />

        {/* Additional SEO meta tags */}
        <meta name="author" content="David Robert" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="theme-color" content="#0891b2" />
        <meta name="msapplication-TileColor" content="#0891b2" />
        <meta name="application-name" content="David Robert Portfolio" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArray) }}
        />
      </head>
      <body
        className="bg-gray-50 text-gray-950 relative pt-28 sm:pt-36 pb-20 sm:pb-24 dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90"
      >
        <div className="bg-[#fbe2e3] absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
        <div className="bg-[#dbd7fb] absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div>

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <MusicProvider>
              <ScrollProgress />
              <Header />
              <SectionIndicator />
              {children}
              <Footer />
              <BottomPlayer />

              <Toaster position="top-right" />
              <ThemeSwitch />
              <CustomCursor />
              <Analytics />

              {/* Breadcrumb Structured Data */}
              <Script
                id="breadcrumb-structured-data"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                      {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": siteUrl
                      }
                    ]
                  })
                }}
              />

              {/* Website Structured Data */}
              <Script
                id="website-structured-data"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    "name": siteName,
                    "url": siteUrl,
                    "description": siteDescription,
                    "publisher": {
                      "@type": "Person",
                      "name": "David Robert",
                      "url": siteUrl,
                      "sameAs": [
                        "https://www.linkedin.com/in/david-robert-ny/",
                        "https://github.com/devdavidrobert"
                      ]
                    },
                    "potentialAction": {
                      "@type": "SearchAction",
                      "target": `${siteUrl}/search?q={search_term_string}`,
                      "query-input": "required name=search_term_string"
                    }
                  })
                }}
              />
            </MusicProvider>
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
