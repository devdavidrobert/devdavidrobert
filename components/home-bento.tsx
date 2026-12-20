"use client";

import Image from "next/image";
import Link from "next/link";
import { BsPauseFill, BsPlayFill } from "react-icons/bs";
import HeroWaveform from "./hero-waveform";
import { triggerCommandPalette } from "./command-palette";
import { useLocale } from "@/context/locale-context";
import { useTheme } from "@/context/theme-context";
import { useMusic } from "@/context/music-context";
import { copy } from "@/lib/i18n";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { albums, shadowsToLightTracks } from "@/lib/music";
import { getVerseOfTheDay } from "@/lib/now";

const miniPeakBars = [34, 48, 42, 58, 52, 66, 61, 78, 72, 85, 89, 100];

export default function HomeBento() {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { state, playTrack, togglePlayPause } = useMusic();

  const t = copy[locale];
  const hero = t.hero;
  const bento = t.bento;
  const featuredAlbum = albums.find((a) => a.id === "from-shadows-to-light") ?? albums[1];
  const primaryProject = projectsData[0];
  const secondProject = projectsData[3]; // KBBL Bilingual Video Platform — showcases Nairobi/SW identity
  const verse = getVerseOfTheDay();

  const primaryStudy = caseStudies[primaryProject.title];
  const secondStudy = caseStudies[secondProject.title];

  const isAlbumPlaying =
    state.isPlaying && state.currentTrack?.album === featuredAlbum.title;

  const handlePlayAlbum = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAlbumPlaying) {
      togglePlayPause();
    } else {
      playTrack(shadowsToLightTracks[0]);
    }
  };

  return (
    <main className="home-page">
      {/* Studio Utility Strip — lives below the clean 3-zone header */}
      <div className="studio-controls-bar" aria-label="Studio preferences">
        <span>{hero.eyebrow}</span>
        <div className="studio-controls-group">
          <button
            type="button"
            className="control-btn"
            onClick={toggleLocale}
            aria-label="Toggle language between English and Kiswahili"
          >
            {locale === "en" ? "EN / SW" : "SW / EN"}
          </button>
          <button
            type="button"
            className="control-btn"
            onClick={toggleTheme}
            aria-label="Toggle between Night Studio and Dawn mode"
          >
            {theme === "dark" ? "Dawn mode" : "Night studio"}
          </button>
          <button
            type="button"
            className="control-btn"
            onClick={triggerCommandPalette}
            aria-label="Open command palette"
          >
            <span>{t.nav.commandHint}</span>
            <span className="control-kbd">⌘K</span>
          </button>
        </div>
      </div>

      {/* Hero: Fraunces display type + dual-meaning sales chart / sound waveform */}
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div>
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
          </div>

          <HeroWaveform />
        </div>
      </section>

      {/* Bento Grid */}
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
          {/* Case Study 1 — Large featured bento tile */}
          <Link
            href={`/projects/${primaryStudy.slug}`}
            className="bento-card bento-span-7"
          >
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
              <span style={{ fontFamily: "var(--mono)", fontSize: "0.76rem", color: "var(--muted)" }}>
                {primaryProject.tags.join(" · ")}
              </span>
              <span className="text-link">{bento.viewCaseStudy} →</span>
            </div>
          </Link>

          {/* Interactive SQL Lab Card */}
          <Link href="/data-work" className="bento-card bento-span-5">
            <div>
              <p className="eyebrow">{bento.labKicker}</p>
              <h3 className="bento-title">{bento.labTitle}</h3>
              <p className="bento-body">{bento.labBody}</p>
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
              <p
                style={{
                  marginTop: "0.85rem",
                  fontFamily: "var(--mono)",
                  fontSize: "0.76rem",
                  color: "var(--muted)",
                  padding: "0.65rem 0.85rem",
                  borderRadius: "0.5rem",
                  background: "var(--paper)",
                  border: "1px solid var(--line)",
                }}
              >
                SELECT region, SUM(actual_kes_k) FROM sales GROUP BY region;
              </p>
            </div>

            <div className="bento-footer">
              <span style={{ fontFamily: "var(--mono)", fontSize: "0.76rem", color: "var(--muted)" }}>
                192 rows · KES
              </span>
              <span className="text-link">{bento.labCta} →</span>
            </div>
          </Link>

          {/* Featured Music Album Card — Sunrise Amber Surface */}
          <div className="bento-card bento-card-music bento-span-8">
            <div className="album-spotlight-row">
              <div className="album-spotlight-cover">
                <Image
                  src="/images/cover-shadows-to-light.jpg"
                  alt="From Shadows to Light dawn artwork"
                  fill
                  sizes="120px"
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
              <span style={{ fontFamily: "var(--mono)", fontSize: "0.76rem", color: "var(--muted)" }}>
                10 tracks · Piano &amp; Worship
              </span>
            </div>
          </div>

          {/* Verse of the Day Widget */}
          <div className="bento-card bento-span-4">
            <div>
              <p className="eyebrow eyebrow-warm">{bento.verseKicker}</p>
              <blockquote className="verse-quote">
                “{locale === "sw" ? verse.textSw : verse.text}”
              </blockquote>
              <p style={{ fontFamily: "var(--mono)", fontSize: "0.78rem", color: "var(--muted)" }}>
                {verse.reference}
              </p>
            </div>
            <div className="bento-footer">
              <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{verse.trackTitle}</span>
              <Link href={`/music/${verse.albumId}`} className="text-link">
                Listen →
              </Link>
            </div>
          </div>

          {/* Case Study 2 — KBBL Bilingual Platform */}
          <Link
            href={`/projects/${secondStudy.slug}`}
            className="bento-card bento-span-6"
          >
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
              <span style={{ fontFamily: "var(--mono)", fontSize: "0.76rem", color: "var(--muted)" }}>
                {secondProject.tags.join(" · ")}
              </span>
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
              <p className="bento-body">
                {bento.notesBody}
              </p>
            </div>
            <Link href="/now" className="bento-media" aria-label={bento.nowCta}>
              <Image
                src="/images/studio-nairobi-dawn.jpg"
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
        </div>
      </section>
    </main>
  );
}
