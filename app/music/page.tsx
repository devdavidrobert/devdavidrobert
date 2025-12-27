import Music from "@/components/music";
import type { Metadata } from "next";
import Script from "next/script";

// JSON-LD structured data for music albums
const musicAlbumsJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    "name": "Peace of God",
    "description": "Songs inspired by biblical promises and God's peace",
    "genre": "Christian Worship",
    "artist": {
      "@type": "Person",
      "name": "David Robert",
      "url": "https://www.devdavidrobert.com",
      "jobTitle": ["Pianist", "Bassist", "Music Producer"],
      "knowsAbout": ["Piano", "Bass Guitar", "Logic Pro", "MainStage", "Music Production", "Christian Music"]
    },
    "publisher": {
      "@type": "Person",
      "name": "David Robert"
    },
    "url": "https://www.devdavidrobert.com/music#peace-of-god",
    "image": "https://www.devdavidrobert.com/Peace%20of%20God/cover.jpg",
    "datePublished": "2024",
    "numTracks": "10",
    "track": [
      {
        "@type": "MusicRecording",
        "name": "Peace of God",
        "duration": "PT3M30S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Plans for Hope",
        "duration": "PT4M15S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Strength in Fear",
        "duration": "PT3M45S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Shepherd's Path",
        "duration": "PT4M00S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Trust the Way",
        "duration": "PT3M55S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Love Endures",
        "duration": "PT4M20S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "All Things Good",
        "duration": "PT3M40S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Through Him",
        "duration": "PT4M10S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Strong and Courageous",
        "duration": "PT3M50S",
        "inAlbum": "Peace of God"
      },
      {
        "@type": "MusicRecording",
        "name": "Eternal Love",
        "duration": "PT4M05S",
        "inAlbum": "Peace of God"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    "name": "From Shadows to Light",
    "description": "Stories of struggle, redemption, and triumph grounded in Scripture",
    "genre": "Christian Worship",
    "artist": {
      "@type": "Person",
      "name": "David Robert",
      "url": "https://www.devdavidrobert.com",
      "jobTitle": ["Pianist", "Bassist", "Music Producer"],
      "knowsAbout": ["Piano", "Bass Guitar", "Logic Pro", "MainStage", "Music Production", "Christian Music"]
    },
    "publisher": {
      "@type": "Person",
      "name": "David Robert"
    },
    "url": "https://www.devdavidrobert.com/music#from-shadows-to-light",
    "image": "https://www.devdavidrobert.com/From%20Shadows%20to%20Light/cover.jpg",
    "datePublished": "2024",
    "numTracks": "10",
    "track": [
      {
        "@type": "MusicRecording",
        "name": "Valley of Tears",
        "duration": "PT4M25S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Chains Broken Free",
        "duration": "PT3M55S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Whispers in the Storm",
        "duration": "PT4M40S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Rise from the Ashes",
        "duration": "PT4M10S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Eternal Anchor",
        "duration": "PT4M35S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Wilderness Road",
        "duration": "PT3M50S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "The Prodigal's Return",
        "duration": "PT4M45S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Overcomer's Crown",
        "duration": "PT4M20S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Oil of Gladness",
        "duration": "PT4M05S",
        "inAlbum": "From Shadows to Light"
      },
      {
        "@type": "MusicRecording",
        "name": "Light in the Prison",
        "duration": "PT3M45S",
        "inAlbum": "From Shadows to Light"
      }
    ]
  }
];

export const metadata: Metadata = {
  title: "Christian Music | Worship Songs & Biblical Albums",
  description: "Discover David Robert's Christian music ministry as a pianist, bassist, and producer. Featuring two powerful albums: 'Peace of God' and 'From Shadows to Light'. Original worship songs crafted with Logic Pro and MainStage, inspired by biblical truths, available for streaming and download.",
  keywords: [
    "David Robert Music",
    "Christian Music Kenya",
    "Worship Music Nairobi",
    "Gospel Music Artist",
    "Peace of God Album",
    "From Shadows to Light Album",
    "Christian Worship Songs",
    "Biblical Music",
    "Faith Based Music",
    "Christian Albums Kenya",
    "Worship Music Ministry",
    "Piano Worship Music",
    "Christian Songwriter Kenya",
    "Praise and Worship Songs",
    "Pianist Kenya",
    "Bassist Nairobi",
    "Music Producer Kenya",
    "Logic Pro Christian Music",
    "MainStage Worship Music",
    "Christian Music Production",
    "Bass Player Kenya",
    "Worship Music Producer",
    "Logic Pro Producer",
    "MainStage Artist",
  ],
  alternates: {
    canonical: "https://www.devdavidrobert.com/music",
  },
  openGraph: {
    title: "Christian Music | Worship Songs & Biblical Albums | David Robert",
    description: "Discover David Robert's Christian music ministry as a pianist, bassist, and producer. Featuring two powerful albums: 'Peace of God' and 'From Shadows to Light'. Original worship songs crafted with Logic Pro and MainStage, inspired by biblical truths.",
    url: "https://www.devdavidrobert.com/music",
    type: "website",
    images: [
      {
        url: "https://www.devdavidrobert.com/Peace%20of%20God/cover.jpg",
        width: 1000,
        height: 1000,
        alt: "Peace of God - Christian Music Album by David Robert",
      },
      {
        url: "https://www.devdavidrobert.com/From%20Shadows%20to%20Light/cover.jpg",
        width: 1000,
        height: 1000,
        alt: "From Shadows to Light - Christian Music Album by David Robert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Music | Worship Songs & Biblical Albums | David Robert",
    description: "Discover David Robert's Christian music ministry as a pianist, bassist, and producer featuring two powerful albums with Logic Pro productions.",
    images: ["https://www.devdavidrobert.com/Peace%20of%20God/cover.jpg"],
  },
  category: "music",
};

export default function MusicPage() {
  return (
    <>
      {/* JSON-LD structured data for music albums */}
      {musicAlbumsJsonLd.map((album, index) => (
        <Script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(album),
          }}
        />
      ))}
      <main className="flex flex-col items-center px-4 sm:px-6 md:px-8 w-full overflow-hidden pt-10">
        <Music />
      </main>
    </>
  );
}
