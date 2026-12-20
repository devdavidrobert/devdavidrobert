"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BsSearch } from "react-icons/bs";
import { useTheme } from "@/context/theme-context";
import { useLocale } from "@/context/locale-context";
import { useMusic } from "@/context/music-context";
import { albums } from "@/lib/music";
import { projectsData } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { notes } from "@/lib/notes";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
}

export const OPEN_CMDK_EVENT = "portfolio-open-cmdk";

export function triggerCommandPalette() {
  window.dispatchEvent(new Event(OPEN_CMDK_EVENT));
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const { playTrack } = useMusic();

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
      if (doc.startViewTransition) {
        doc.startViewTransition(() => router.push(href));
      } else {
        router.push(href);
      }
      closePalette();
    },
    [router, closePalette]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (!next) {
            setQuery("");
            setSelectedIndex(0);
          }
          return next;
        });
      }
      if (event.key === "Escape") {
        closePalette();
      }
    };
    const onCustomOpen = () => {
      setQuery("");
      setSelectedIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_CMDK_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_CMDK_EVENT, onCustomOpen);
    };
  }, [closePalette]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: "home", group: "Navigate", label: "Home — From Shadows to Light", hint: "/", action: () => navigate("/") },
      { id: "work", group: "Navigate", label: "Work & Case Studies", hint: "/projects", action: () => navigate("/projects") },
      { id: "lab", group: "Navigate", label: "Lab — Ask the Data (SQL)", hint: "/data-work", action: () => navigate("/data-work") },
      { id: "music", group: "Navigate", label: "Music & Albums", hint: "/music", action: () => navigate("/music") },
      { id: "notes", group: "Navigate", label: "Notes (EN / SW)", hint: "/notes", action: () => navigate("/notes") },
      { id: "now", group: "Navigate", label: "Now — Nairobi", hint: "/now", action: () => navigate("/now") },
      { id: "about", group: "Navigate", label: "About David Robert", hint: "/about", action: () => navigate("/about") },
      { id: "contact", group: "Navigate", label: "Contact — Start a message", hint: "/contact", action: () => navigate("/contact") },
    ];

    const actionItems: CommandItem[] = [
      {
        id: "toggle-theme",
        group: "Controls",
        label: theme === "dark" ? "Switch to Dawn (light mode)" : "Switch to Night Studio (dark mode)",
        hint: "Theme",
        action: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: "toggle-locale",
        group: "Controls",
        label: locale === "en" ? "Badili kwenda Kiswahili (SW)" : "Switch to English (EN)",
        hint: "EN / SW",
        action: () => {
          toggleLocale();
          closePalette();
        },
      },
    ];

    const caseItems: CommandItem[] = projectsData.map((project) => {
      const slug = caseStudies[project.title]?.slug ?? "";
      return {
        id: `case-${slug}`,
        group: "Case studies",
        label: project.title,
        hint: caseStudies[project.title]?.role ?? "Project",
        action: () => navigate(`/projects/${slug}`),
      };
    });

    const albumItems: CommandItem[] = albums.map((album) => ({
      id: `album-${album.id}`,
      group: "Albums",
      label: album.title,
      hint: `${album.tracks.length} tracks`,
      action: () => navigate(`/music/${album.id}`),
    }));

    const trackItems: CommandItem[] = albums.flatMap((album) =>
      album.tracks.slice(0, 6).map((track) => ({
        id: `track-${track.id}`,
        group: "Play track",
        label: track.title,
        hint: album.title,
        action: () => {
          playTrack(track);
          closePalette();
        },
      }))
    );

    const noteItems: CommandItem[] = notes.map((note) => ({
      id: `note-${note.slug}`,
      group: "Notes",
      label: locale === "sw" ? note.titleSw : note.title,
      hint: note.readTime,
      action: () => navigate(`/notes/${note.slug}`),
    }));

    return [...navItems, ...actionItems, ...caseItems, ...albumItems, ...noteItems, ...trackItems];
  }, [theme, locale, toggleTheme, toggleLocale, playTrack, navigate, closePalette]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    acc[item.group] = acc[item.group] ?? [];
    acc[item.group].push(item);
    return acc;
  }, {});

  let flatCursor = 0;

  return (
    <div
      className="cmdk-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={closePalette}
    >
      <div className="cmdk-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-input-wrap">
          <BsSearch aria-hidden="true" style={{ color: "var(--muted)" }} />
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            placeholder="Jump to work, SQL lab, tracks, notes, or switch theme / language…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && filtered[selectedIndex]) {
                e.preventDefault();
                filtered[selectedIndex].action();
              }
            }}
          />
          <span className="cmdk-hint">Esc</span>
        </div>

        <div className="cmdk-list">
          {filtered.length === 0 ? (
            <p style={{ padding: "1.5rem", textAlign: "center", color: "var(--muted)", fontSize: "0.9rem" }}>
              No matches for “{query}”. Try “music”, “SQL”, “Swahili”, or “contact”.
            </p>
          ) : (
            Object.entries(grouped).map(([group, groupItems]) => (
              <div key={group}>
                <p className="cmdk-group-label">{group}</p>
                {groupItems.map((item) => {
                  const idx = flatCursor++;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`cmdk-item${isSelected ? " is-selected" : ""}`}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                    >
                      <span>{item.label}</span>
                      <span className="cmdk-hint">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
