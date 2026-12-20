"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Link from "next/link";
import { BsChevronDown, BsChevronUp, BsPauseFill, BsPlayFill, BsPlus } from "react-icons/bs";
import AlbumWaveform from "./album-waveform";
import { useMusic, type Track } from "@/context/music-context";
import { useLocale } from "@/context/locale-context";
import { shepifyYouTubeUrl, type Album } from "@/lib/music";
import { copy } from "@/lib/i18n";
import shadowsCoverImg from "@/assets/images/cover-shadows-to-light.jpg";
import peaceCoverImg from "@/assets/images/cover-peace-of-god.jpg";

const MusicVinyl3D = dynamic(() => import("./three/music-vinyl-3d"), {
  ssr: false,
  loading: () => <div className="vinyl-stage" aria-hidden="true" />,
});

function TrackRow({ track, index }: { track: Track; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const { playTrack, togglePlayPause, addToQueue, state } = useMusic();
  const { locale } = useLocale();
  const t = copy[locale].music;

  const isCurrent = state.currentTrack?.id === track.id;
  const isPlaying = isCurrent && state.isPlaying;
  const hasDetails = Boolean(track.verse || track.summary || track.styling || track.persona);

  return (
    <div className={`track-row${isCurrent ? " is-active" : ""}`}>
      <div className="track-main">
        <span className="track-num">{String(index + 1).padStart(2, "0")}</span>
        <div className="track-info">
          <h4>{track.title}</h4>
          {(track.inspiration || track.bibleGrounding) && (
            <p className="track-ref">
              {track.inspiration || track.bibleGrounding}
              {isPlaying ? " · Playing" : ""}
            </p>
          )}
        </div>
        <div className="track-controls">
          <button
            type="button"
            onClick={() => (isCurrent ? togglePlayPause() : playTrack(track))}
            className={`track-btn ${isPlaying ? "is-playing" : "is-primary"}`}
            aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
          >
            {isPlaying ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
            <span>{isPlaying ? "Pause" : "Play"}</span>
          </button>
          <button
            type="button"
            onClick={() => addToQueue(track)}
            className="track-btn"
            aria-label={`Add ${track.title} to queue`}
            title="Add to queue"
          >
            <BsPlus aria-hidden="true" />
          </button>
          {hasDetails && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="track-btn"
              aria-expanded={expanded}
              aria-label={expanded ? `Hide notes for ${track.title}` : `Show notes for ${track.title}`}
            >
              {expanded ? <BsChevronUp aria-hidden="true" /> : <BsChevronDown aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>

      {expanded && track.verse && <p className="track-verse">“{track.verse}”</p>}

      {expanded && (track.summary || track.styling || track.persona) && (
        <div className="track-detail">
          {track.summary && (
            <div>
              <p className="track-detail-label">{t.storyLabel}</p>
              <p>{track.summary}</p>
            </div>
          )}
          {(track.styling || track.persona) && (
            <div>
              {track.styling && (
                <>
                  <p className="track-detail-label">{t.styleLabel}</p>
                  <p>{track.styling}</p>
                </>
              )}
              {track.persona && (
                <>
                  <p className="track-detail-label" style={{ marginTop: "0.85rem" }}>
                    {t.personaLabel}
                  </p>
                  <p>
                    <em>{track.persona}</em>
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AlbumPageView({ album }: { album: Album }) {
  const { playTrack, addToQueue } = useMusic();
  const { locale } = useLocale();
  const t = copy[locale].music;

  const coverSrc =
    album.id === "from-shadows-to-light"
      ? shadowsCoverImg.src
      : album.id === "peace-of-god"
        ? peaceCoverImg.src
        : album.coverImage;

  const handlePlayAlbum = () => {
    if (album.tracks.length === 0) return;
    playTrack(album.tracks[0]);
    album.tracks.slice(1).forEach((track) => addToQueue(track));
  };

  return (
    <main className="music-page">
      <Link href="/music" className="text-link">
        ← {t.backToMusic}
      </Link>

      <section className="music-hero-3d" style={{ marginTop: "1.75rem" }}>
        <div>
          <p className="album-meta">
            {album.year} · {album.tracks.length} {t.tracksLabel} · {album.genre}
          </p>
          <h1 className="album-title">{album.title}</h1>
          <p className="album-subtitle">{album.subtitle}</p>
          <div className="album-actions">
            <button type="button" onClick={handlePlayAlbum} className="button-primary button-warm">
              <BsPlayFill aria-hidden="true" />
              <span>{t.playAlbum}</span>
            </button>
            <button
              type="button"
              onClick={() => album.tracks.forEach((tr) => addToQueue(tr))}
              className="button-secondary"
            >
              <BsPlus aria-hidden="true" />
              <span>{t.queueAlbum}</span>
            </button>
            <a
              href={shepifyYouTubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              YouTube ↗
            </a>
          </div>
        </div>
        <MusicVinyl3D coverImage={coverSrc} albumTitle={album.title} />
      </section>

      <AlbumWaveform albumTitle={album.title} />

      <div className="tracklist">
        {album.tracks.map((track, idx) => (
          <TrackRow key={track.id} track={track} index={idx} />
        ))}
      </div>

      <aside className="music-disclosure" style={{ marginTop: "2rem" }}>
        <strong>{t.disclosureTitle}:</strong> {album.productionNote}
      </aside>
    </main>
  );
}
