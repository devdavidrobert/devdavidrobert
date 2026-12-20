"use client";

import { useRef, useState } from "react";
import Link from "next/link";

const CHORDS = [
  { name: "Cmaj9", sub: "Dawn open", freqs: [130.81, 196.0, 246.94, 293.66, 329.63] },
  { name: "Am9", sub: "Night teal", freqs: [110.0, 164.81, 196.0, 246.94, 261.63] },
  { name: "Fmaj7", sub: "Still water", freqs: [174.61, 220.0, 261.63, 329.63] },
  { name: "G6/9", sub: "Sunrise amber", freqs: [196.0, 246.94, 293.66, 329.63, 440.0] },
];

export default function SecretChordPad() {
  const ctxRef = useRef<AudioContext | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const playChord = (idx: number, freqs: number[]) => {
    setActiveIdx(idx);
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!ctxRef.current) ctxRef.current = new AudioCtx();
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.gain.exponentialRampToValueAtTime(0.22, now + 0.12);
      master.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);
      master.connect(ctx.destination);

      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(980, now);
        filter.frequency.exponentialRampToValueAtTime(320, now + 2.6);

        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((i - 2) * 3, now);

        osc.connect(filter);
        filter.connect(master);
        osc.start(now + i * 0.03);
        osc.stop(now + 2.9);
      });
    } catch {
      // Ignore if browser disallows Web Audio
    }

    setTimeout(() => {
      setActiveIdx((current) => (current === idx ? null : current));
    }, 900);
  };

  return (
    <main className="content-page">
      <Link href="/" className="text-link">
        ← Back to studio
      </Link>

      <div className="page-intro" style={{ marginTop: "2rem" }}>
        <p className="eyebrow eyebrow-warm">Hidden room · Konami unlocked</p>
        <h1 className="page-heading">The dawn chord room</h1>
        <p>
          You found the quiet sketchpad behind the portfolio. Tap any voicing below to play warm filtered chords built right in the Web Audio API — no audio files downloaded.
        </p>
      </div>

      <div className="chord-pad-grid">
        {CHORDS.map((chord, idx) => (
          <button
            key={chord.name}
            type="button"
            className={`chord-pad${activeIdx === idx ? " is-playing" : ""}`}
            onClick={() => playChord(idx, chord.freqs)}
          >
            <span className="chord-name">{chord.name}</span>
            <span className="chord-sub">{chord.sub}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
