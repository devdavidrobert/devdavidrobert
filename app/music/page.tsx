import type { Metadata } from "next";
import Music from "@/components/music";
import { albums } from "@/lib/music";

const siteUrl = "https://www.devdavidrobert.com";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Listen to Scripture-inspired worship projects by David Robert: Peace of God and From Shadows to Light.",
  alternates: { canonical: "/music" },
  openGraph: {
    type: "music.album",
    title: "Music | David Robert",
    description:
      "Scripture-inspired worship projects: Peace of God and From Shadows to Light.",
    url: "/music",
    images: [
      {
        url: "/Peace%20of%20God/cover.jpg",
        width: 1000,
        height: 1000,
        alt: "Peace of God album cover",
      },
      {
        url: "/From%20Shadows%20to%20Light/cover.jpg",
        width: 1000,
        height: 1000,
        alt: "From Shadows to Light album cover",
      },
    ],
  },
};

const musicAlbumsJsonLd = albums.map((album) => ({
  "@context": "https://schema.org",
  "@type": "MusicAlbum",
  name: album.title,
  description: album.subtitle,
  genre: album.genre,
  datePublished: album.year,
  numTracks: album.tracks.length,
  url: `${siteUrl}/music#${album.id}`,
  image: album.coverImage.startsWith("http")
    ? album.coverImage
    : `${siteUrl}${album.coverImage}`,
  byArtist: {
    "@type": "Person",
    name: "David Robert",
    url: siteUrl,
  },
  track: album.tracks.map((track, idx) => ({
    "@type": "MusicRecording",
    position: idx + 1,
    name: track.title,
    inAlbum: album.title,
    description: track.verse || track.summary,
  })),
}));

export default function MusicPage() {
  return (
    <>
      {musicAlbumsJsonLd.map((album, index) => (
        <script
          key={album.name}
          id={`music-album-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(album) }}
        />
      ))}
      <main>
        <Music />
      </main>
    </>
  );
}
