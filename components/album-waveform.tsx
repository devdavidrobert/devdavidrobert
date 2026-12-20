"use client";

import { useEffect, useRef } from "react";
import { useMusic } from "@/context/music-context";
import { useTheme } from "@/context/theme-context";

export default function AlbumWaveform({ albumTitle }: { albumTitle: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { state, getFrequencyData } = useMusic();
  const { theme } = useTheme();
  const phaseRef = useRef(0);

  const isAlbumActive = state.currentTrack?.album === albumTitle && state.isPlaying;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const freqBuffer = new Uint8Array(new ArrayBuffer(128));
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const bars = 64;
      const gap = 3;
      const barW = Math.max(2, (w - gap * (bars - 1)) / bars);
      const live = isAlbumActive && getFrequencyData(freqBuffer);
      const isDark = theme === "dark";

      if (!prefersReduced) {
        phaseRef.current += isAlbumActive ? 0.08 : 0.015;
      }

      for (let i = 0; i < bars; i++) {
        const u = i / (bars - 1);
        let mag = 0.16;
        if (live) {
          const idx = Math.min(freqBuffer.length - 1, Math.floor(u * freqBuffer.length));
          mag = Math.min(1, Math.abs(freqBuffer[idx] - 128) / 64 + 0.12);
        } else {
          const seed = Math.sin(u * Math.PI * 6.5 + phaseRef.current) * 0.5 + 0.5;
          const env = Math.sin(Math.PI * u);
          mag = 0.12 + seed * (isAlbumActive ? 0.72 : 0.34) * (0.35 + 0.65 * env);
        }

        const bh = Math.max(4, mag * (h - 10));
        const x = i * (barW + gap);
        const y = (h - bh) / 2;

        ctx.fillStyle = isDark
          ? u > 0.55
            ? `rgba(242, 166, 90, ${isAlbumActive ? 0.9 : 0.5})`
            : `rgba(110, 202, 182, ${isAlbumActive ? 0.85 : 0.45})`
          : u > 0.55
            ? `rgba(185, 94, 26, ${isAlbumActive ? 0.88 : 0.48})`
            : `rgba(20, 94, 88, ${isAlbumActive ? 0.82 : 0.42})`;
        ctx.fillRect(x, y, barW, bh);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [isAlbumActive, getFrequencyData, theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "54px", display: "block", marginBottom: "1.25rem" }}
      aria-hidden="true"
    />
  );
}
