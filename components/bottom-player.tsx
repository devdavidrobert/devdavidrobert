"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  BsList,
  BsPauseFill,
  BsPlayFill,
  BsRepeat,
  BsRepeat1,
  BsShuffle,
  BsSkipEndFill,
  BsSkipStartFill,
  BsTextLeft,
  BsVolumeMuteFill,
  BsVolumeUpFill,
  BsX,
} from "react-icons/bs";
import { useMusic } from "@/context/music-context";
import { getLyricsForTrack } from "@/lib/lyrics";

function formatTime(time: number): string {
  if (!Number.isFinite(time) || time < 0) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function BottomPlayer() {
  const {
    state,
    audioRef,
    playTrack,
    togglePlayPause,
    seekTo,
    setVolume,
    nextTrack,
    previousTrack,
    toggleShuffle,
    setRepeat,
  } = useMusic();

  const [expandedView, setExpandedView] = useState<"none" | "queue" | "lyrics">("none");
  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  const progressPercentage =
    state.duration > 0 ? Math.min(100, (state.currentTime / state.duration) * 100) : 0;

  const lyrics = state.currentTrack ? getLyricsForTrack(state.currentTrack.id) : null;

  const handleProgressClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || state.duration <= 0) return;
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    seekTo(ratio * state.duration);
  };

  const handleVolumeClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    setVolume(ratio);
  };

  const cycleRepeat = () => {
    const modes: Array<"off" | "all" | "one"> = ["off", "all", "one"];
    const next = modes[(modes.indexOf(state.repeat) + 1) % modes.length];
    setRepeat(next);
  };

  return (
    <>
      <audio ref={audioRef} crossOrigin="anonymous" preload="metadata" style={{ display: "none" }} />

      {state.currentTrack && (
        <>
          {expandedView !== "none" && (
            <aside
              className="player-drawer"
              aria-label={expandedView === "queue" ? "Playback queue" : "Track lyrics"}
            >
              <div className="player-drawer-header">
                <h3>
                  {expandedView === "queue"
                    ? `Queue (${state.queue.length})`
                    : lyrics?.title || state.currentTrack.title}
                </h3>
                <button
                  type="button"
                  className="track-btn"
                  onClick={() => setExpandedView("none")}
                  aria-label="Close panel"
                >
                  <BsX aria-hidden="true" />
                </button>
              </div>
              <div className="player-drawer-body">
                {expandedView === "queue" && (
                  state.queue.length === 0 ? (
                    <p className="contact-fallback">No tracks in queue.</p>
                  ) : (
                    <div>
                      {state.queue.map((track, index) => {
                        const active = index === state.currentIndex;
                        return (
                          <button
                            key={`${track.id}-${index}`}
                            type="button"
                            onClick={() => playTrack(track)}
                            className={`queue-item${active ? " is-active" : ""}`}
                          >
                            <span className="track-num">{String(index + 1).padStart(2, "0")}</span>
                            <span style={{ minWidth: 0, flex: 1 }}>
                              <span
                                style={{
                                  display: "block",
                                  fontFamily: "var(--display)",
                                  fontSize: "0.95rem",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {track.title}
                              </span>
                              <span className="player-artist">{track.album}</span>
                            </span>
                            {active && state.isPlaying && (
                              <span className="track-ref">Playing</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )
                )}

                {expandedView === "lyrics" && (
                  lyrics ? (
                    <div>
                      {lyrics.sections.map((section, idx) => (
                        <div className="lyrics-section" key={`${section.type}-${idx}`}>
                          <h4>{section.type}</h4>
                          <p>{section.content}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="contact-fallback">No lyrics available for this track.</p>
                  )
                )}
              </div>
            </aside>
          )}

          <div className="player-bar" role="region" aria-label="Audio player">
            <div
              ref={progressRef}
              className="player-progress-track"
              onClick={handleProgressClick}
              role="slider"
              aria-label="Seek position"
              aria-valuemin={0}
              aria-valuemax={Math.round(state.duration || 0)}
              aria-valuenow={Math.round(state.currentTime)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") seekTo(Math.min(state.duration, state.currentTime + 5));
                if (e.key === "ArrowLeft") seekTo(Math.max(0, state.currentTime - 5));
              }}
            >
              <div className="player-progress-fill" style={{ width: `${progressPercentage}%` }} />
            </div>

            <div className="player-inner">
              <div className="player-track">
                <div className="player-art">
                  <Image
                    src={state.currentTrack.coverImage}
                    alt={`${state.currentTrack.album} cover`}
                    width={44}
                    height={44}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="player-title">{state.currentTrack.title}</p>
                  <p className="player-artist">
                    {state.currentTrack.artist} · {state.currentTrack.album}
                  </p>
                </div>
              </div>

              <div className="player-transport">
                <div className="player-buttons">
                  <button
                    type="button"
                    onClick={toggleShuffle}
                    className={`track-btn${state.shuffle ? " is-primary" : ""}`}
                    aria-label={state.shuffle ? "Disable shuffle" : "Enable shuffle"}
                    aria-pressed={state.shuffle}
                    title="Shuffle"
                  >
                    <BsShuffle aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={previousTrack}
                    className="track-btn"
                    aria-label="Previous track"
                    title="Previous"
                  >
                    <BsSkipStartFill aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className={`track-btn ${state.isPlaying ? "is-playing" : "is-primary"}`}
                    aria-label={state.isPlaying ? "Pause" : "Play"}
                    title={state.isPlaying ? "Pause" : "Play"}
                  >
                    {state.isPlaying ? (
                      <BsPauseFill aria-hidden="true" />
                    ) : (
                      <BsPlayFill aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={nextTrack}
                    className="track-btn"
                    aria-label="Next track"
                    title="Next"
                  >
                    <BsSkipEndFill aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={cycleRepeat}
                    className={`track-btn${state.repeat !== "off" ? " is-primary" : ""}`}
                    aria-label={`Repeat mode: ${state.repeat}`}
                    title={`Repeat: ${state.repeat}`}
                  >
                    {state.repeat === "one" ? (
                      <BsRepeat1 aria-hidden="true" />
                    ) : (
                      <BsRepeat aria-hidden="true" />
                    )}
                  </button>
                </div>
                <div className="player-time">
                  <span>{formatTime(state.currentTime)}</span>
                  <span>/</span>
                  <span>{formatTime(state.duration)}</span>
                </div>
              </div>

              <div className="player-extra">
                <button
                  type="button"
                  onClick={() => setVolume(state.volume > 0 ? 0 : 0.7)}
                  className="track-btn"
                  aria-label={state.volume === 0 ? "Unmute" : "Mute"}
                  title={state.volume === 0 ? "Unmute" : "Mute"}
                >
                  {state.volume === 0 ? (
                    <BsVolumeMuteFill aria-hidden="true" />
                  ) : (
                    <BsVolumeUpFill aria-hidden="true" />
                  )}
                </button>
                <div
                  ref={volumeRef}
                  className="player-volume"
                  onClick={handleVolumeClick}
                  aria-label="Volume"
                >
                  <div className="player-volume-fill" style={{ width: `${state.volume * 100}%` }} />
                </div>
                {lyrics && (
                  <button
                    type="button"
                    onClick={() => setExpandedView(expandedView === "lyrics" ? "none" : "lyrics")}
                    className={`track-btn${expandedView === "lyrics" ? " is-primary" : ""}`}
                    aria-label="Toggle lyrics"
                    aria-pressed={expandedView === "lyrics"}
                  >
                    <BsTextLeft aria-hidden="true" />
                    <span>Lyrics</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedView(expandedView === "queue" ? "none" : "queue")}
                  className={`track-btn${expandedView === "queue" ? " is-primary" : ""}`}
                  aria-label="Toggle queue"
                  aria-pressed={expandedView === "queue"}
                >
                  <BsList aria-hidden="true" />
                  <span>Queue</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
