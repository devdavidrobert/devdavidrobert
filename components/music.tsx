"use client";

import Image from "next/image";
import Link from "next/link";
import { BsPauseFill, BsPlayFill, BsPlus } from "react-icons/bs";
import { useMusic } from "@/context/music-context";
import { useLocale } from "@/context/locale-context";
import { albums, shepifyYouTubeUrl, type Album } from "@/lib/music";
import { copy } from "@/lib/i18n";

function coverForAlbum(album: Album): string {
  if (album.id === "from-shadows-to-light") return "/images/cover-shadows-to-light.jpg";
  if (album.id === "peace-of-god") return "/images/cover-peace-of-god.jpg";
  return album.coverImage;
}

export default function Music() {
  const { state, playTrack, togglePlayPause, addToQueue } = useMusic();
  const { locale } = useLocale();
  const t = copy[locale].music;

  return (
    <div className="music-page">
      <div className="page-intro">
        <p className="eyebrow eyebrow-warm">{t.eyebrow}</p>
        <h1 className="page-heading">{t.heading}</h1>
        <p>{t.intro}</p>
      </div>

      <aside className="music-disclosure" aria-label={t.disclosureTitle}>
        <strong>{t.disclosureTitle}:</strong> {t.disclosureBody}{" "}
        <a className="text-link" href={shepifyYouTubeUrl} target="_blank" rel="noopener noreferrer">
          Shepify Entertainment ↗
        </a>
      </aside>

      <div className="album-grid">
        {albums.map((album) => {
          const isAlbumPlaying = state.isPlaying && state.currentTrack?.album === album.title;
          const handlePlay = () => {
            if (isAlbumPlaying) {
              togglePlayPause();
            } else if (album.tracks.length > 0) {
              playTrack(album.tracks[0]);
              album.tracks.slice(1).forEach((track) => addToQueue(track));
            }
          };

          return (
            <article key={album.id} className="album-card">
              <Link
                href={`/music/${album.id}`}
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  border: "1px solid var(--line)",
                  display: "block",
                }}
              >
                <Image
                  src={coverForAlbum(album)}
                  alt={`${album.title} artwork`}
                  fill
                  sizes="160px"
                  style={{ objectFit: "cover" }}
                />
              </Link>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                <p className="album-meta">
                  {album.year} · {album.tracks.length} {t.tracksLabel} · {album.genre}
                </p>
                <h2 style={{ font: "400 1.85rem/1.1 var(--display)", margin: 0 }}>
                  <Link href={`/music/${album.id}`} style={{ color: "inherit", textDecoration: "none" }}>
                    {album.title}
                  </Link>
                </h2>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.55 }}>
                  {album.subtitle}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", marginTop: "0.5rem" }}>
                  <button
                    type="button"
                    onClick={handlePlay}
                    className={`button-primary${isAlbumPlaying ? " button-warm" : ""}`}
                    style={{ padding: "0.55rem 1rem", minHeight: "2.45rem", fontSize: "0.85rem" }}
                  >
                    {isAlbumPlaying ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
                    <span>{isAlbumPlaying ? "Pause" : t.playAlbum}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => album.tracks.forEach((tr) => addToQueue(tr))}
                    className="button-secondary"
                    style={{ padding: "0.55rem 0.9rem", minHeight: "2.45rem", fontSize: "0.85rem" }}
                    aria-label={`${t.queueAlbum} ${album.title}`}
                  >
                    <BsPlus aria-hidden="true" />
                    <span>Queue</span>
                  </button>
                  <Link href={`/music/${album.id}`} className="text-link" style={{ alignSelf: "center", fontSize: "0.86rem" }}>
                    {t.openAlbum} →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick highlight tracklist for From Shadows to Light */}
      <section aria-labelledby="featured-tracklist-heading">
        <div className="section-top">
          <div>
            <p className="eyebrow eyebrow-warm">From Shadows to Light</p>
            <h2 id="featured-tracklist-heading">Tracklist preview</h2>
          </div>
          <Link href="/music/from-shadows-to-light" className="text-link">
            Full album stories &amp; verses →
          </Link>
        </div>
        <div className="tracklist">
          {albums[1].tracks.slice(0, 5).map((track, idx) => {
            const active = state.currentTrack?.id === track.id;
            const playing = active && state.isPlaying;
            return (
              <div key={track.id} className={`track-row${active ? " is-active" : ""}`}>
                <div className="track-main">
                  <span className="track-num">{String(idx + 1).padStart(2, "0")}</span>
                  <div className="track-info">
                    <h4>{track.title}</h4>
                    <p className="track-ref">{track.bibleGrounding}</p>
                  </div>
                  <div className="track-controls">
                    <button
                      type="button"
                      className={`track-btn ${playing ? "is-playing" : "is-primary"}`}
                      onClick={() => (active ? togglePlayPause() : playTrack(track))}
                    >
                      {playing ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
                      <span>{playing ? "Pause" : "Play"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
