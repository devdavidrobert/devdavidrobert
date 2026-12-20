"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { BsPauseFill, BsPlayFill, BsPlus } from "react-icons/bs";
import { useMusic } from "@/context/music-context";
import { useLocale } from "@/context/locale-context";
import { albums, shepifyYouTubeUrl, type Album } from "@/lib/music";
import { copy } from "@/lib/i18n";
import shadowsCoverImg from "@/assets/images/cover-shadows-to-light.jpg";
import peaceCoverImg from "@/assets/images/cover-peace-of-god.jpg";

const MusicVinyl3D = dynamic(() => import("./three/music-vinyl-3d"), {
  ssr: false,
  loading: () => <div className="vinyl-stage" aria-hidden="true" />,
});

function coverForAlbum(album: Album) {
  if (album.id === "from-shadows-to-light") return shadowsCoverImg;
  if (album.id === "peace-of-god") return peaceCoverImg;
  return album.coverImage;
}

export default function Music() {
  const { state, playTrack, togglePlayPause, addToQueue } = useMusic();
  const { locale } = useLocale();
  const t = copy[locale].music;

  const activeCover =
    state.currentTrack?.album === "Peace of God"
      ? peaceCoverImg.src
      : shadowsCoverImg.src;

  const activeTitle = state.currentTrack?.album ?? "From Shadows to Light";

  return (
    <div className="music-page">
      {/* 3D Vinyl Turntable Hero */}
      <section className="music-hero-3d" aria-label="Discography showcase">
        <div className="page-intro" style={{ marginBottom: 0 }}>
          <p className="eyebrow eyebrow-warm">{t.eyebrow}</p>
          <h1 className="page-heading">{t.heading}</h1>
          <p>{t.intro}</p>
          <div className="hero-actions" style={{ marginTop: "1.5rem" }}>
            <button
              type="button"
              className="button-primary button-warm"
              onClick={() => {
                if (state.isPlaying) {
                  togglePlayPause();
                } else {
                  playTrack(albums[1].tracks[0]);
                  albums[1].tracks.slice(1).forEach((tr) => addToQueue(tr));
                }
              }}
            >
              {state.isPlaying ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
              <span>{state.isPlaying ? "Pause playback" : t.playAlbum}</span>
            </button>
            <a className="button-secondary" href={shepifyYouTubeUrl} target="_blank" rel="noopener noreferrer">
              Shepify YouTube ↗
            </a>
          </div>
        </div>
        <MusicVinyl3D coverImage={activeCover} albumTitle={activeTitle} />
      </section>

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
                  borderRadius: "0.85rem",
                  overflow: "hidden",
                  border: "1px solid var(--line)",
                  display: "block",
                }}
              >
                <Image
                  src={coverForAlbum(album)}
                  alt={`${album.title} artwork`}
                  fill
                  sizes="180px"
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
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.55, margin: 0 }}>
                  {album.subtitle}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", marginTop: "0.5rem" }}>
                  <button
                    type="button"
                    onClick={handlePlay}
                    className={`button-primary${isAlbumPlaying ? " button-warm" : ""}`}
                    style={{ padding: "0.5rem 1rem", minHeight: "2.35rem", fontSize: "0.84rem" }}
                  >
                    {isAlbumPlaying ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
                    <span>{isAlbumPlaying ? "Pause" : t.playAlbum}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => album.tracks.forEach((tr) => addToQueue(tr))}
                    className="button-secondary"
                    style={{ padding: "0.5rem 0.9rem", minHeight: "2.35rem", fontSize: "0.84rem" }}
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
