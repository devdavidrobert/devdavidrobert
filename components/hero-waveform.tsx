"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BsPauseFill, BsPlayFill } from "react-icons/bs";
import { useMusic } from "@/context/music-context";
import { useLocale } from "@/context/locale-context";
import { useTheme } from "@/context/theme-context";
import { monthOrder, syntheticSalesData } from "@/lib/sales-sample";
import { shadowsToLightTracks } from "@/lib/music";
import { copy } from "@/lib/i18n";

type MorphMode = "data" | "blend" | "sound";

export default function HeroWaveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { state, getFrequencyData, playTrack, togglePlayPause } = useMusic();
  const { locale } = useLocale();
  const { theme } = useTheme();
  const t = copy[locale].hero;

  const [mode, setMode] = useState<MorphMode>("blend");
  const targetMorphRef = useRef(0.5);
  const currentMorphRef = useRef(0.5);
  const hoverXRef = useRef<number | null>(null);
  const phaseRef = useRef(0);

  const featuredTrack = shadowsToLightTracks[0];
  const isFeaturedPlaying = state.currentTrack?.id === featuredTrack.id && state.isPlaying;

  // Monthly revenue normalized 0..1 from the real synthetic East African sales sample
  const monthlySeries = useMemo(() => {
    const totals = monthOrder.map((month) => {
      const sum = syntheticSalesData
        .filter((r) => r.month === month)
        .reduce((acc, r) => acc + r.actualKesK, 0);
      return { month, sum };
    });
    const min = Math.min(...totals.map((d) => d.sum));
    const max = Math.max(...totals.map((d) => d.sum));
    return totals.map((d) => ({
      month: d.month,
      value: d.sum,
      norm: (d.sum - min) / Math.max(1, max - min),
    }));
  }, []);

  useEffect(() => {
    if (state.isPlaying) {
      targetMorphRef.current = 0.88;
    } else if (mode === "data") {
      targetMorphRef.current = 0;
    } else if (mode === "sound") {
      targetMorphRef.current = 1;
    } else {
      targetMorphRef.current = 0.48;
    }
  }, [mode, state.isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    );
    const staticOnly = prefersReduced || (saveData && !state.isPlaying);
    const freqBuffer = new Uint8Array(new ArrayBuffer(128));
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const sampleSalesCurve = (u: number): number => {
      const scaled = u * (monthlySeries.length - 1);
      const i0 = Math.floor(scaled);
      const i1 = Math.min(monthlySeries.length - 1, i0 + 1);
      const frac = scaled - i0;
      // Smoothstep interpolation
      const smooth = frac * frac * (3 - 2 * frac);
      return monthlySeries[i0].norm * (1 - smooth) + monthlySeries[i1].norm * smooth;
    };

    const draw = () => {
      rafId = 0;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const padX = 28;
      const padTop = 32;
      const padBottom = 34;
      const chartW = Math.max(40, w - padX * 2);
      const chartH = Math.max(40, h - padTop - padBottom);

      ctx.clearRect(0, 0, w, h);

      // Smooth morph interpolation
      currentMorphRef.current += (targetMorphRef.current - currentMorphRef.current) * (staticOnly ? 1 : 0.08);
      const morph = currentMorphRef.current;

      const isDark = theme === "dark";
      const gridColor = isDark ? "rgba(210, 232, 226, 0.09)" : "rgba(18, 38, 41, 0.09)";
      const labelColor = isDark ? "rgba(158, 181, 178, 0.72)" : "rgba(75, 97, 96, 0.82)";
      const tealRgb = isDark ? "110, 202, 182" : "20, 94, 88";
      const amberRgb = isDark ? "242, 166, 90" : "185, 94, 26";

      // Subtle chart gridlines fade gently as waveform dominates
      const gridAlpha = Math.max(0.18, 1 - morph * 0.75);
      ctx.save();
      ctx.globalAlpha = gridAlpha;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      for (let g = 0; g <= 3; g++) {
        const gy = padTop + (chartH / 3) * g;
        ctx.beginPath();
        ctx.moveTo(padX, gy);
        ctx.lineTo(w - padX, gy);
        ctx.stroke();
      }
      ctx.restore();

      const hasLiveAudio = getFrequencyData(freqBuffer);
      const samples = 140;
      const points: Array<{ x: number; y: number }> = [];

      if (!staticOnly) {
        phaseRef.current += state.isPlaying ? 0.075 : 0.024;
      }
      const phase = phaseRef.current;

      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const x = padX + u * chartW;

        // Data curve y
        const salesNorm = sampleSalesCurve(u);
        const dataY = padTop + chartH * (1 - salesNorm * 0.82 - 0.09);

        // Sound waveform y (real Web Audio API when playing, harmonic voice when idle)
        const envelope = Math.sin(Math.PI * u);
        let soundOffset = 0;
        if (hasLiveAudio) {
          const bufIdx = Math.min(freqBuffer.length - 1, Math.floor(u * freqBuffer.length));
          const normalized = (freqBuffer[bufIdx] - 128) / 128;
          soundOffset = normalized * chartH * 0.72 * (0.45 + 0.55 * envelope);
        } else {
          const carrier =
            Math.sin(u * Math.PI * 10 + phase * 1.4) * 0.55 +
            Math.sin(u * Math.PI * 22 - phase * 2.1) * 0.25 +
            Math.cos(u * Math.PI * 5 + phase * 0.7) * 0.2;
          const amp = state.isPlaying ? 0.36 : 0.26;
          soundOffset = carrier * chartH * amp * (0.3 + 0.7 * envelope);
        }
        const soundY = padTop + chartH * 0.5 + soundOffset;

        const y = dataY * (1 - morph) + soundY * morph;
        points.push({ x, y });
      }

      // Soft ambient gradient fill below the unified line
      const fillGrad = ctx.createLinearGradient(padX, 0, w - padX, 0);
      fillGrad.addColorStop(0, `rgba(${tealRgb}, ${0.18 - morph * 0.05})`);
      fillGrad.addColorStop(0.55, `rgba(${tealRgb}, 0.08)`);
      fillGrad.addColorStop(1, `rgba(${amberRgb}, ${0.16 + morph * 0.1})`);

      ctx.beginPath();
      ctx.moveTo(points[0].x, padTop + chartH);
      for (const p of points) ctx.lineTo(p.x, p.y);
      ctx.lineTo(points[points.length - 1].x, padTop + chartH);
      ctx.closePath();
      ctx.fillStyle = fillGrad;
      ctx.fill();

      // Main luminous line transitioning from night-teal to sunrise amber
      const lineGrad = ctx.createLinearGradient(padX, 0, w - padX, 0);
      lineGrad.addColorStop(0, `rgb(${tealRgb})`);
      lineGrad.addColorStop(0.52, `rgba(${tealRgb}, 0.95)`);
      lineGrad.addColorStop(1, `rgb(${amberRgb})`);

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = state.isPlaying ? 2.8 : 2.3;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();

      // Quiet monthly markers when in data/blend mode
      if (morph < 0.78) {
        const dotAlpha = Math.max(0, 1 - morph / 0.78);
        ctx.save();
        ctx.globalAlpha = dotAlpha;
        monthlySeries.forEach((d, idx) => {
          const u = idx / (monthlySeries.length - 1);
          const x = padX + u * chartW;
          const y = padTop + chartH * (1 - d.norm * 0.82 - 0.09);
          const blendedY = y * (1 - morph) + (padTop + chartH * 0.5) * morph;
          ctx.beginPath();
          ctx.arc(x, blendedY, idx === monthlySeries.length - 1 ? 4 : 2.4, 0, Math.PI * 2);
          ctx.fillStyle = idx === monthlySeries.length - 1 ? `rgb(${amberRgb})` : `rgb(${tealRgb})`;
          ctx.fill();
        });
        ctx.restore();
      }

      // Axis footer labels
      ctx.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = labelColor;
      ctx.textAlign = "left";
      ctx.fillText(morph > 0.7 ? "440 Hz" : t.waveAxisStart, padX, h - 12);
      ctx.textAlign = "center";
      ctx.fillText(
        state.isPlaying
          ? `${state.currentTrack?.title ?? "Playing"}`
          : morph < 0.3
            ? "KES Revenue Trend"
            : morph > 0.7
              ? "Audio Waveform"
              : "Data  ↔  Sound",
        w / 2,
        h - 12
      );
      ctx.textAlign = "right";
      ctx.fillText(morph > 0.7 ? "20 Hz" : t.waveAxisEnd, w - padX, h - 12);

      // Interactive hover cursor line
      if (hoverXRef.current !== null) {
        const hx = Math.max(padX, Math.min(w - padX, hoverXRef.current));
        const u = (hx - padX) / chartW;
        const idx = Math.round(u * (monthlySeries.length - 1));
        const datum = monthlySeries[Math.max(0, Math.min(monthlySeries.length - 1, idx))];

        ctx.save();
        ctx.strokeStyle = `rgba(${amberRgb}, 0.5)`;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(hx, padTop);
        ctx.lineTo(hx, padTop + chartH);
        ctx.stroke();
        ctx.setLineDash([]);

        if (morph < 0.72) {
          const text = `${datum.month}: KES ${(datum.value / 1000).toFixed(1)}M`;
          ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
          const tw = ctx.measureText(text).width + 14;
          const bx = Math.min(w - padX - tw, Math.max(padX, hx - tw / 2));
          ctx.fillStyle = isDark ? "rgba(7, 20, 23, 0.9)" : "rgba(255, 252, 245, 0.95)";
          ctx.fillRect(bx, 6, tw, 20);
          ctx.fillStyle = `rgb(${amberRgb})`;
          ctx.textAlign = "left";
          ctx.fillText(text, bx + 7, 20);
        }
        ctx.restore();
      }

      if (!staticOnly && isVisible && isTabVisible) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const schedule = () => {
      if (!staticOnly && isVisible && isTabVisible && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        schedule();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
              if (isVisible) {
                schedule();
              } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { threshold: 0.05 }
          )
        : null;

    observer?.observe(canvas);
    document.addEventListener("visibilitychange", handleVisibility);

    draw();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", resize);
    };
  }, [monthlySeries, getFrequencyData, state.isPlaying, state.currentTrack?.title, theme, t.waveAxisStart, t.waveAxisEnd]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    hoverXRef.current = x;
    if (!state.isPlaying) {
      const ratio = Math.max(0, Math.min(1, x / rect.width));
      targetMorphRef.current = ratio;
      if (ratio < 0.33) setMode("data");
      else if (ratio > 0.67) setMode("sound");
      else setMode("blend");
    }
  };

  const handlePointerLeave = () => {
    hoverXRef.current = null;
  };

  const handleToggleSample = () => {
    if (isFeaturedPlaying) {
      togglePlayPause();
    } else if (state.currentTrack?.id === featuredTrack.id) {
      togglePlayPause();
    } else {
      playTrack(featuredTrack);
    }
  };

  return (
    <div className="waveform-panel">
      <div className="waveform-top">
        <span className="eyebrow-warm" style={{ fontSize: "0.78rem", fontWeight: 500 }}>
          {state.isPlaying ? state.currentTrack?.title : "Regional Trend & Signal"}
        </span>

        <div className="segmented-bar" role="group" aria-label="Waveform display mode">
          <button
            type="button"
            className={`segmented-btn${mode === "data" ? " is-active" : ""}`}
            onClick={() => setMode("data")}
          >
            {t.modeData}
          </button>
          <button
            type="button"
            className={`segmented-btn${mode === "blend" ? " is-active" : ""}`}
            onClick={() => setMode("blend")}
          >
            {t.modeBlend}
          </button>
          <button
            type="button"
            className={`segmented-btn${mode === "sound" ? " is-active" : ""}`}
            onClick={() => setMode("sound")}
          >
            {t.modeSound}
          </button>
        </div>
      </div>

      <div
        className="waveform-canvas-wrap"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <canvas
          ref={canvasRef}
          className="waveform-canvas"
          role="img"
          aria-label="Animated chart line morphing between East African sales revenue trend and live audio waveform"
        />
      </div>

      <div className="waveform-footer">
        <span>{state.isPlaying ? t.waveCaptionPlaying : t.waveCaptionIdle}</span>
        <button
          type="button"
          className={`waveform-play-btn${isFeaturedPlaying ? " is-playing" : ""}`}
          onClick={handleToggleSample}
        >
          {isFeaturedPlaying ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
          <span>{isFeaturedPlaying ? t.pauseSample : t.playSample}</span>
        </button>
      </div>
    </div>
  );
}
