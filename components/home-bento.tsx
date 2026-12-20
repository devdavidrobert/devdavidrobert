"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BsChevronDown, BsChevronUp, BsPauseFill, BsPlayFill, BsVolumeMute, BsVolumeUp } from "react-icons/bs";
import type { HorizonMood, PrismMode } from "./three/hero-prism-scene";
import { triggerCommandPalette } from "./command-palette";
import { useLocale } from "@/context/locale-context";
import { useTheme } from "@/context/theme-context";
import { useMusic } from "@/context/music-context";
import { copy } from "@/lib/i18n";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { albums, shadowsToLightTracks } from "@/lib/music";
import { getVerseOfTheDay } from "@/lib/now";
import shadowsCoverImg from "@/assets/images/cover-shadows-to-light.jpg";
import studioDawnImg from "@/assets/images/studio-nairobi-dawn.jpg";

const HeroPrismScene = dynamic(() => import("./three/hero-prism-scene"), {
  ssr: false,
  loading: () => (
    <div
      className="hero-canvas-layer"
      style={{
        background:
          "radial-gradient(ellipse 60% 55% at 68% 46%, rgba(240,163,82,0.18), transparent 68%), radial-gradient(ellipse 50% 45% at 50% 60%, rgba(99,199,180,0.12), transparent 70%)",
      }}
      aria-hidden="true"
    />
  ),
});

const miniPeakBars = [34, 48, 42, 58, 52, 66, 61, 78, 72, 85, 89, 100];

const marqueeItems = [
  "Software Engineering",
  "Interactive 3D",
  "Sales Operations",
  "Browser SQL Lab",
  "Worship Music",
  "English & Kiswahili",
  "Nairobi, Kenya",
];

export default function HomeBento() {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { state, playTrack, togglePlayPause } = useMusic();

  const [prismMode, setPrismMode] = useState<PrismMode>("sculpture");
  const [mood, setMood] = useState<HorizonMood>("night");
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [chimeOn, setChimeOn] = useState(true);

  const t = copy[locale];
  const hero = t.hero;
  const bento = t.bento;
  const featuredAlbum = albums.find((a) => a.id === "from-shadows-to-light") ?? albums[1];
  const primaryProject = projectsData[0];
  const secondProject = projectsData[3];
  const thirdProject = projectsData[6]; // KICCHI CARE
  const verse = getVerseOfTheDay();

  const primaryStudy = caseStudies[primaryProject.title];
  const secondStudy = caseStudies[secondProject.title];
  const thirdStudy = caseStudies[thirdProject.title];

  const isAlbumPlaying =
    state.isPlaying && state.currentTrack?.album === featuredAlbum.title;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key.toLowerCase() === "h") {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handlePlayAlbum = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAlbumPlaying) {
      togglePlayPause();
    } else {
      playTrack(shadowsToLightTracks[0]);
      setPrismMode("sound");
    }
  };

  return (
    <main className="home-page">
      {/* Full-Viewport Interactive 3D Hero Stage */}
      <section className="hero-stage" aria-labelledby="hero-title">
        <HeroPrismScene mode={prismMode} mood={mood} soundChimeEnabled={chimeOn} />
        <div className="hero-vignette" aria-hidden="true" />

        <div className="hero-overlay">
          <div className="hero-copy">
            <p className="hero-kicker">{hero.eyebrow}</p>
            <h1 id="hero-title" className="hero-title">
              {hero.title}
            </h1>
            <p className="hero-description">{hero.subtitle}</p>
            <div className="hero-actions">
              <Link className="button-primary" href="/projects">
                {hero.primaryCta}
              </Link>
              <Link className="button-secondary" href="/data-work">
                {hero.secondaryCta}
              </Link>
            </div>
            <p className="hero-scene-hint">
              {locale === "sw"
                ? "Buruta kuzungusha sanamu ya 3D · Bonyeza H kuficha vidhibiti"
                : "Drag anywhere to orbit the 3D sculpture · Press H to hide controls"}
            </p>
          </div>
        </div>

        {/* Collapsible Bottom Control Dock (zero viewport clutter) */}
        <div className="prism-dock-wrap">
          <button
            type="button"
            className="prism-dock-toggle"
            onClick={() => setDockCollapsed((prev) => !prev)}
            aria-expanded={!dockCollapsed}
          >
            {dockCollapsed ? <BsChevronUp aria-hidden="true" /> : <BsChevronDown aria-hidden="true" />}
            <span>{dockCollapsed ? "Show Controls" : "Hide Controls"}</span>
          </button>

          <div
            className={`prism-dock${dockCollapsed ? " is-collapsed" : ""}`}
            role="toolbar"
            aria-label="3D sculpture controls"
          >
            <div className="dock-group" role="group" aria-label="Sculpture mode">
              <button
                type="button"
                className={`dock-btn${prismMode === "sculpture" ? " is-active" : ""}`}
                onClick={() => setPrismMode("sculpture")}
                aria-pressed={prismMode === "sculpture"}
              >
                {locale === "sw" ? "Sanamu" : "Sculpture"}
              </button>
              <button
                type="button"
                className={`dock-btn${prismMode === "data" ? " is-active" : ""}`}
                onClick={() => setPrismMode("data")}
                aria-pressed={prismMode === "data"}
              >
                {locale === "sw" ? "Mauzo" : "Sales Data"}
              </button>
              <button
                type="button"
                className={`dock-btn is-warm${prismMode === "sound" ? " is-active" : ""}`}
                onClick={() => setPrismMode("sound")}
                aria-pressed={prismMode === "sound"}
              >
                {locale === "sw" ? "Sauti" : "Sound Wave"}
              </button>
            </div>

            <div className="dock-divider" aria-hidden="true" />

            <div className="dock-group" role="group" aria-label="Lighting mood">
              {(["night", "twilight", "dawn"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`dock-btn${mood === m ? " is-active" : ""}`}
                  onClick={() => setMood(m)}
                  aria-pressed={mood === m}
                >
                  {m === "night" ? "Night" : m === "twilight" ? "Twilight" : "Dawn"}
                </button>
              ))}
            </div>

            <div className="dock-divider" aria-hidden="true" />

            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
              <button
                type="button"
                className={`dock-action${isAlbumPlaying ? " is-active" : ""}`}
                onClick={handlePlayAlbum}
              >
                {isAlbumPlaying ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
                <span>{isAlbumPlaying ? hero.pauseSample : hero.playSample}</span>
              </button>
              <button
                type="button"
                className="dock-action"
                onClick={() => setChimeOn((prev) => !prev)}
                aria-pressed={chimeOn}
                aria-label={chimeOn ? "Mute chord chimes" : "Enable chord chimes"}
                title={chimeOn ? "Chime on" : "Chime muted"}
              >
                {chimeOn ? <BsVolumeUp aria-hidden="true" /> : <BsVolumeMute aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Divider */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`}>
              {item}
              <span className="marquee-sep"> · </span>
            </span>
          ))}
        </div>
      </div>

      {/* 4-Column Proof Strip */}
      <section className="proof-strip" aria-label="Studio snapshot">
        <div className="proof-item">
          <p className="proof-num">07</p>
          <p className="proof-label">
            {locale === "sw" ? "Tovuti na miradi iliyokamilika" : "Shipped web platforms & case studies"}
          </p>
        </div>
        <div className="proof-item">
          <p className="proof-num">192</p>
          <p className="proof-label">
            {locale === "sw" ? "Safu za data kwenye maabara ya SQL" : "Interactive rows in the live SQL lab"}
          </p>
        </div>
        <div className="proof-item">
          <p className="proof-num">20</p>
          <p className="proof-label">
            {locale === "sw" ? "Nyimbo za ibada kwenye albamu mbili" : "Original worship tracks across two albums"}
          </p>
        </div>
        <div className="proof-item">
          <p className="proof-num">EN / SW</p>
          <p className="proof-label">
            {locale === "sw" ? "Kamilifu kwa Kiingereza na Kiswahili" : "Bilingual English & Kiswahili experience"}
          </p>
        </div>
      </section>

      {/* Quiet Studio Preference Strip */}
      <div className="home-prefs-bar" aria-label="Studio preferences">
        <span>
          {locale === "sw"
            ? "Chagua lugha, mandhari ya mwanga, au ruka haraka popote."
            : "Switch language, lighting theme, or jump straight to any project, query, or track."}
        </span>
        <div className="studio-controls-group">
          <button type="button" className="control-btn" onClick={toggleLocale}>
            {locale === "en" ? "Kiswahili (SW)" : "English (EN)"}
          </button>
          <button type="button" className="control-btn" onClick={toggleTheme}>
            {theme === "dark" ? "Morning paper" : "Night studio"}
          </button>
          <button type="button" className="control-btn" onClick={triggerCommandPalette}>
            <span>{t.nav.commandHint}</span>
            <span className="control-kbd">⌘K</span>
          </button>
        </div>
      </div>

      {/* Curated Bento Showcase */}
      <section className="bento-section" aria-labelledby="bento-heading">
        <div className="section-top">
          <div>
            <p className="eyebrow">{bento.eyebrow}</p>
            <h2 id="bento-heading">{bento.heading}</h2>
          </div>
          <Link className="text-link" href="/projects">
            {bento.allWork} →
          </Link>
        </div>

        <div className="bento-grid">
          {/* Case Study 01 — Featured 7-col tile */}
          <Link href={`/projects/${primaryStudy.slug}`} className="bento-card bento-span-7">
            <div>
              <div className="bento-meta">
                <span>{bento.caseStudyLabel} 01</span>
                <span aria-hidden="true">·</span>
                <span>{primaryStudy.role}</span>
                <span aria-hidden="true">·</span>
                <span>{primaryStudy.timeline}</span>
              </div>
              <h3 className="bento-title">{primaryProject.title}</h3>
              <p className="bento-body">{primaryStudy.problem}</p>
            </div>
            <div className="bento-media">
              <Image
                src={primaryProject.imageUrl}
                alt={`${primaryProject.title} website preview`}
                fill
                sizes="(max-width: 900px) 100vw, 55vw"
                priority
              />
            </div>
            <div className="bento-footer">
              <span className="bento-stack">{primaryProject.tags.join(" · ")}</span>
              <span className="text-link">{bento.viewCaseStudy} →</span>
            </div>
          </Link>

          {/* Interactive SQL Lab & 3D Skyline Card */}
          <Link href="/data-work" className="bento-card bento-span-5">
            <div>
              <p className="eyebrow">{bento.labKicker}</p>
              <h3 className="bento-title">{bento.labTitle}</h3>
              <p className="bento-body">
                {locale === "sw"
                  ? "Endesha maswali ya SQL moja kwa moja kwenye kivinjari na uchunguze mji wa mauzo ya 3D."
                  : "Run live SQL queries in the browser, explore KPI variance dashboards, and orbit the 3D regional sales skyline."}
              </p>
            </div>

            <div>
              <div className="mini-bars" aria-hidden="true">
                {miniPeakBars.map((height, idx) => (
                  <span
                    key={idx}
                    className={`mini-bar${idx >= 9 ? " is-peak" : ""}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <p className="sql-preview-box">
                SELECT region, SUM(actual_kes_k) FROM sales GROUP BY region;
              </p>
            </div>

            <div className="bento-footer">
              <span className="bento-stack">SQL · 3D Skyline · KES</span>
              <span className="text-link">{bento.labCta} →</span>
            </div>
          </Link>

          {/* Featured Music Album Card — Sunrise Amber Surface */}
          <div className="bento-card bento-card-music bento-span-8">
            <div className="album-spotlight-row">
              <div className="album-spotlight-cover">
                <Image
                  src={shadowsCoverImg}
                  alt="From Shadows to Light album artwork"
                  fill
                  sizes="148px"
                />
              </div>
              <div>
                <p className="eyebrow eyebrow-warm">{bento.musicKicker}</p>
                <h3 className="bento-title">{bento.musicTitle}</h3>
                <p className="bento-body">{bento.musicBody}</p>
              </div>
            </div>

            <div className="bento-footer">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                <button
                  type="button"
                  onClick={handlePlayAlbum}
                  className="button-primary button-warm"
                >
                  {isAlbumPlaying ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
                  <span>{isAlbumPlaying ? hero.pauseSample : bento.musicPlay}</span>
                </button>
                <Link href={`/music/${featuredAlbum.id}`} className="button-secondary">
                  {bento.musicOpen} →
                </Link>
              </div>
              <span className="bento-stack">10 tracks · 3D Vinyl Stage</span>
            </div>
          </div>

          {/* Verse of the Day Widget */}
          <div className="bento-card bento-span-4">
            <div>
              <p className="eyebrow eyebrow-warm">{bento.verseKicker}</p>
              <blockquote className="verse-quote">
                “{locale === "sw" ? verse.textSw : verse.text}”
              </blockquote>
              <p className="bento-stack">{verse.reference}</p>
            </div>
            <div className="bento-footer">
              <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>{verse.trackTitle}</span>
              <Link href={`/music/${verse.albumId}`} className="text-link">
                Listen →
              </Link>
            </div>
          </div>

          {/* Case Study 02 — KBBL Bilingual Video Platform */}
          <Link href={`/projects/${secondStudy.slug}`} className="bento-card bento-span-6">
            <div>
              <div className="bento-meta">
                <span>{bento.caseStudyLabel} 02</span>
                <span aria-hidden="true">·</span>
                <span>EN / SW</span>
              </div>
              <h3 className="bento-title">{secondProject.title}</h3>
              <p className="bento-body">{secondStudy.problem}</p>
            </div>
            <div className="bento-media">
              <Image
                src={secondProject.imageUrl}
                alt={`${secondProject.title} screenshot`}
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>
            <div className="bento-footer">
              <span className="bento-stack">{secondProject.tags.join(" · ")}</span>
              <span className="text-link">{bento.viewCaseStudy} →</span>
            </div>
          </Link>

          {/* Now / Nairobi Studio Photo Card */}
          <article className="bento-card bento-span-6">
            <div>
              <p className="eyebrow">{bento.nowKicker}</p>
              <h3 className="bento-title">
                <Link href="/now" style={{ color: "inherit", textDecoration: "none" }}>
                  {bento.nowTitle}
                </Link>
              </h3>
              <p className="bento-body">{bento.notesBody}</p>
            </div>
            <Link href="/now" className="bento-media" aria-label={bento.nowCta}>
              <Image
                src={studioDawnImg}
                alt="Quiet upright piano and wooden studio desk catching amber dawn light in Nairobi"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </Link>
            <div className="bento-footer">
              <Link href="/notes" className="text-link">
                {bento.notesCta}
              </Link>
              <Link href="/now" className="text-link">
                {bento.nowCta} →
              </Link>
            </div>
          </article>

          {/* Full-width Editorial Spotlight — KICCHI CARE */}
          <Link href={`/projects/${thirdStudy.slug}`} className="bento-card bento-span-12">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.75rem",
                alignItems: "center",
              }}
            >
              <div>
                <div className="bento-meta">
                  <span>{bento.caseStudyLabel} 03</span>
                  <span aria-hidden="true">·</span>
                  <span>{thirdStudy.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>Safeguarding-First Web</span>
                </div>
                <h3 className="bento-title">{thirdProject.title}</h3>
                <p className="bento-body">{thirdProject.description}</p>
              </div>
              <div className="bento-media" style={{ aspectRatio: "16 / 9" }}>
                <Image
                  src={thirdProject.imageUrl}
                  alt={`${thirdProject.title} preview`}
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </div>
            <div className="bento-footer">
              <span className="bento-stack">{thirdProject.tags.join(" · ")}</span>
              <span className="text-link">{bento.viewCaseStudy} →</span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
