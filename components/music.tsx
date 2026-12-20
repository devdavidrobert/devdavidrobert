"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import SectionHeading from "./section-heading";
import { motion, AnimatePresence } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { useMusic, Track } from "@/context/music-context";

const peaceOfGodTracks: Track[] = [
  {
    id: "peace-of-god-1",
    title: "Peace of God",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Philippians 4:6-7",
    verse: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
    audioFile: "/Peace of God/Peace of God.mp3"
  },
  {
    id: "peace-of-god-2",
    title: "Plans for Hope",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Jeremiah 29:11",
    verse: "'For I know the plans I have for you,' declares the Lord, 'plans to prosper you and not to harm you, plans to give you hope and a future.'",
    audioFile: "/Peace of God/Plan for Hope.mp3"
  },
  {
    id: "peace-of-god-3",
    title: "Strength in Fear",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Isaiah 41:10",
    verse: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
    audioFile: "/Peace of God/Strength in Fear.mp3"
  },
  {
    id: "peace-of-god-4",
    title: "Shepherd's Path",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Psalm 23:1-4",
    verse: "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul. He guides me along the right paths for his name's sake. Even though I walk through the darkest valley, I will fear no evil, for you are with me.",
    audioFile: "/Peace of God/Shephard's Path.mp3"
  },
  {
    id: "peace-of-god-5",
    title: "Trust the Way",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Proverbs 3:5-6",
    verse: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    audioFile: "/Peace of God/Trust the Way.mp3"
  },
  {
    id: "peace-of-god-6",
    title: "Love Endures",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "1 Corinthians 13:4-7",
    verse: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs. Love does not delight in evil but rejoices with the truth. It always protects, always trusts, always hopes, always perseveres.",
    audioFile: "/Peace of God/Love Endures.mp3"
  },
  {
    id: "peace-of-god-7",
    title: "All Things Good",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Romans 8:28",
    verse: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
    audioFile: "/Peace of God/All Things Good.mp3"
  },
  {
    id: "peace-of-god-8",
    title: "Through Him",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Philippians 4:13",
    verse: "I can do all this through him who gives me strength.",
    audioFile: "/Peace of God/Through Him.mp3"
  },
  {
    id: "peace-of-god-9",
    title: "Strong and Courageous",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "Joshua 1:9",
    verse: "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    audioFile: "/Peace of God/Strong and Courageous.mp3"
  },
  {
    id: "peace-of-god-10",
    title: "Eternal Love",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: "/Peace of God/cover.jpg",
    inspiration: "John 3:16",
    verse: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    audioFile: "/Peace of God/Eternal Love.mp3"
  }
];

const shadowsToLightTracks: Track[] = [
  {
    id: "shadows-to-light-1",
    title: "Valley of Tears",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "A young mother overwhelmed by loss and isolation wanders through a metaphorical 'valley' of despair. She cries out to God in her darkest night and emerges with renewed strength as dawn breaks.",
    bibleGrounding: "Psalm 23:4, Psalm 30:5",
    styling: "Slow-building acoustic ballad with gentle piano and strings",
    persona: "A weary parent sharing a bedside testimony",
    audioFile: "/From Shadows to Light/Valley of Tears.mp3"
  },
  {
    id: "shadows-to-light-2",
    title: "Chains Broken Free",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "A prisoner's journal following a man trapped in cycles of addiction. Through Scripture and prayer, he experiences liberation and helps others break their own chains.",
    bibleGrounding: "Galatians 5:1, Isaiah 61:1",
    styling: "Mid-tempo rock-infused worship with driving guitars",
    persona: "A reformed rebel recounting his turnaround",
    audioFile: "/From Shadows to Light/Chains Broken Free.mp3"
  },
  {
    id: "shadows-to-light-3",
    title: "Whispers in the Storm",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "A sailor's log during a fierce sea storm. Amid crashing waves, he hears God's quiet voice guiding him to safe harbor, finding peace that surpasses understanding.",
    bibleGrounding: "1 Kings 19:11-12, Philippians 4:6-7",
    styling: "Atmospheric folk with ambient sounds layered over acoustic guitar",
    persona: "An anxious wanderer whispering from a weathered diary",
    audioFile: "/From Shadows to Light/Whispers in the Storm.mp3"
  },
  {
    id: "shadows-to-light-4",
    title: "Rise from the Ashes",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "A business owner whose dreams crumble in failure and betrayal. From the 'ashes' of ruin, she rebuilds by surrendering to God's plan, emerging stronger like a phoenix.",
    bibleGrounding: "Isaiah 61:3, Romans 8:28",
    styling: "Upbeat contemporary Christian pop with synth elements",
    persona: "A resilient dreamer sharing her comeback story",
    audioFile: "/From Shadows to Light/Rise from the Ashes.mp3"
  },
  {
    id: "shadows-to-light-5",
    title: "Eternal Anchor",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "An elder's reflection on a lifetime of battles with doubt and hardship, anchoring in God&apos;s unchanging love. A vision of heaven's hope closes the journey.",
    bibleGrounding: "Hebrews 6:19, Revelation 21:4",
    styling: "Hymn-like gospel with choir backups and piano",
    persona: "A wise elder imparting legacy wisdom",
    audioFile: "/From Shadows to Light/Eternal Anchor.mp3"
  },
  {
    id: "shadows-to-light-6",
    title: "Wilderness Road",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "A journey through the wilderness represents life's challenges, learning to trust God's guidance even when the path seems unclear.",
    bibleGrounding: "Exodus 13:21-22, Isaiah 43:19",
    styling: "Folk-inspired acoustic with gentle guitar melodies",
    persona: "A weary traveler finding strength in the journey",
    audioFile: "/From Shadows to Light/Wilderness Road.mp3"
  },
  {
    id: "shadows-to-light-7",
    title: "The Prodigal's Return",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "The story of a wayward soul who leaves home seeking fulfillment, only to find emptiness and return to the loving arms of their Heavenly Father.",
    bibleGrounding: "Luke 15:11-32, Jeremiah 31:3",
    styling: "Ballad with emotive vocals and orchestral elements",
    persona: "A humbled wanderer with a repentant heart",
    audioFile: "/From Shadows to Light/The Prodigal's Return.mp3"
  },
  {
    id: "shadows-to-light-8",
    title: "Overcomer's Crown",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "Celebrating the victory that comes through perseverance in faith, reminding us that our struggles produce strength and eternal reward.",
    bibleGrounding: "James 1:12, 2 Timothy 4:7-8",
    styling: "Uplifting anthem with powerful vocals and choir harmonies",
    persona: "A victorious warrior sharing their testimony",
    audioFile: "/From Shadows to Light/Overcomer's Crown.mp3"
  },
  {
    id: "shadows-to-light-9",
    title: "Oil of Gladness",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "Finding joy and healing through God's comfort, replacing mourning with gladness and despair with hope.",
    bibleGrounding: "Isaiah 61:3, Psalm 45:7",
    styling: "Worshipful ballad with smooth melodies",
    persona: "A healed heart expressing gratitude",
    audioFile: "/From Shadows to Light/Oil of Gladness.mp3"
  },
  {
    id: "shadows-to-light-10",
    title: "Light in the Prison",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: "/From Shadows to Light/cover.jpg",
    summary: "Even in our darkest moments of confinement, God's light shines through, bringing freedom and hope.",
    bibleGrounding: "Psalm 139:11-12, Isaiah 42:7",
    styling: "Introspective acoustic piece with subtle light instrumentation",
    persona: "A prisoner finding freedom in God's presence",
    audioFile: "/From Shadows to Light/Light in the Prison.mp3"
  }
];

// Track Play Button Component
function TrackPlayButton({ track, isCurrentlyPlaying }: { track: Track; isCurrentlyPlaying: boolean }) {
  const { playTrack, togglePlayPause, state } = useMusic();

  const handleClick = () => {
    if (isCurrentlyPlaying) {
      togglePlayPause();
    } else {
      playTrack(track);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 flex-shrink-0 shadow-sm hover:shadow-md ${
        isCurrentlyPlaying && state.isPlaying
          ? "bg-green-500 hover:bg-green-600 text-white"
          : "bg-primary-500 hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-500 text-white"
      }`}
      aria-label={
        isCurrentlyPlaying && state.isPlaying
          ? `Pause ${track.title}`
          : `Play ${track.title}`
      }
    >
      {isCurrentlyPlaying && state.isPlaying ? (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      ) : (
        <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </button>
  );
}

// Track Item for First Album (With Verse)
function SimpleTrack({
  track,
  index
}: {
  track: Track;
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { state, addToQueue } = useMusic();

  const isCurrentlyPlaying = state.currentTrack?.id === track.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <div className={`border-b border-gray-100 dark:border-gray-800 last:border-0 py-4 -mx-4 px-4 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors duration-200 rounded-lg ${
        isCurrentlyPlaying ? "bg-primary-50/30 dark:bg-primary-900/10 border-primary-200 dark:border-primary-800" : ""
      }`}>
        <div className="flex items-start gap-4">
          <span className={`text-sm font-mono w-6 pt-1 text-right flex-shrink-0 ${
            isCurrentlyPlaying ? "text-primary-600 dark:text-primary-400" : "text-gray-400 dark:text-gray-500"
          }`}>
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <h4 className={`font-medium ${
                  isCurrentlyPlaying ? "text-primary-700 dark:text-primary-300" : "text-gray-900 dark:text-white"
                }`}>
                  {track.title}
                </h4>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {track.inspiration}
                </span>
              </div>

              <div className="flex items-center gap-2 ml-2">
                <TrackPlayButton track={track} isCurrentlyPlaying={isCurrentlyPlaying} />

                {/* Now Playing Indicator */}
                {isCurrentlyPlaying && state.isPlaying && (
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0ms" }} />
                    <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
                    <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
                  </div>
                )}

                <button
                  onClick={() => addToQueue(track)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all duration-200 flex-shrink-0"
                  title="Add to queue"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </button>

                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all duration-200 flex-shrink-0"
                  aria-label={isExpanded ? "Hide verse" : "Show verse"}
                >
                  <motion.svg
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-primary-500 dark:text-primary-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                      </svg>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic">
                        {track.verse}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Track Item for Second Album (Expandable)
function DetailedTrack({
  track,
  index
}: {
  track: Track;
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { state, addToQueue } = useMusic();

  const isCurrentlyPlaying = state.currentTrack?.id === track.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <div className={`border-b border-gray-100 dark:border-gray-800 last:border-0 py-4 -mx-4 px-4 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors duration-200 rounded-lg ${
        isCurrentlyPlaying ? "bg-primary-50/30 dark:bg-primary-900/10 border-primary-200 dark:border-primary-800" : ""
      }`}>
        <div className="flex items-start gap-4">
          <span className={`text-sm font-mono w-6 pt-1 text-right flex-shrink-0 ${
            isCurrentlyPlaying ? "text-primary-600 dark:text-primary-400" : "text-gray-400 dark:text-gray-500"
          }`}>
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <h4 className={`font-medium ${
                  isCurrentlyPlaying ? "text-primary-700 dark:text-primary-300" : "text-gray-900 dark:text-white"
                }`}>
                  {track.title}
                </h4>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {track.bibleGrounding}
                </span>
              </div>

              <div className="flex items-center gap-2 ml-2">
                <TrackPlayButton track={track} isCurrentlyPlaying={isCurrentlyPlaying} />

                {/* Now Playing Indicator */}
                {isCurrentlyPlaying && state.isPlaying && (
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0ms" }} />
                    <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
                    <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
                  </div>
                )}

                <button
                  onClick={() => addToQueue(track)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all duration-200 flex-shrink-0"
                  title="Add to queue"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </button>

                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all duration-200 flex-shrink-0"
                  aria-label={isExpanded ? "Show less" : "Show more"}
                >
                  <motion.svg
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
                    <div>
                      <h5 className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1.5 font-sans">
                        Story
                      </h5>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        {track.summary}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <h5 className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1.5 font-sans">
                          Musical Style
                        </h5>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {track.styling}
                        </p>
                      </div>
                      <div>
                        <h5 className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1.5 font-sans">
                          Persona
                        </h5>
                        <p className="text-sm text-gray-600 dark:text-gray-300 italic">
                          {track.persona}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Music Platforms Component
function MusicPlatforms({ variant }: { variant?: "primary" | "secondary" }) {
  const platforms = [
    {
      name: "Spotify",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#1DB954">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.6-.12-.421.18-.78.6-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.241 1.081zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
        </svg>
      ),
      url: "#"
    },
    {
      name: "Apple Music",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#FC3C44">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
      ),
      url: "#"
    },
    {
      name: "Amazon Music",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#FF9900">
          <path d="M20.574 3.429a1.8 1.8 0 0 0-1.8-1.8H5.226a1.8 1.8 0 0 0-1.8 1.8v17.142a1.8 1.8 0 0 0 1.8 1.8h13.548a1.8 1.8 0 0 0 1.8-1.8V3.429zM12 4.8a7.2 7.2 0 1 1 0 14.4 7.2 7.2 0 0 1 0-14.4zm0 12.6a5.4 5.4 0 1 0 0-10.8 5.4 5.4 0 0 0 0 10.8z"/>
        </svg>
      ),
      url: "#"
    },
    {
      name: "YouTube Music",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#FF0000">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      url: "#"
    },
    {
      name: "Tidal",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#000000">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 18.5c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7z"/>
          <circle cx="12" cy="12" r="3" fill="#000000"/>
        </svg>
      ),
      url: "#"
    },
    {
      name: "Deezer",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#00C2FF">
          <path d="M18.81 4.16v3.03H24V4.16h-5.19zM6.27 8v3.029h5.19V8H6.27zm6.27 0v3.029h5.19V8h-5.19zM0 8v3.029h5.19V8H0zm6.27 4.57v3.029h5.19v-3.029H6.27zm6.27 0v3.029h5.19v-3.029h-5.19zM0 12.57v3.029h5.19V12.57H0zm6.27 4.57v3.029h5.19V16.14H6.27zm6.27 0v3.029h5.19V16.14h-5.19zM0 16.14v3.029h5.19V16.14H0z"/>
        </svg>
      ),
      url: "#"
    },
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Available on
        </h4>
        <div className={`w-8 h-px ${
          variant === "primary"
            ? "bg-primary-500"
            : "bg-gray-400 dark:bg-gray-500"
        }`} />
      </div>
      <div className="flex flex-wrap gap-3">
        {platforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-all duration-200 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
            title={`Listen on ${platform.name}`}
          >
            {platform.icon}
            <span className="hidden sm:inline">{platform.name}</span>
          </a>
        ))}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 italic">
        Links to streaming platforms will be added soon
      </p>
    </div>
  );
}

// Album Card Component
function AlbumCard({
  title,
  subtitle,
  trackCount,
  coverImage,
  variant = "primary",
  tracks,
  children
}: {
  title: string;
  subtitle: string;
  trackCount: number;
  coverImage: string;
  variant?: "primary" | "secondary";
  tracks: Track[];
  children: React.ReactNode;
}) {
  const { playTrack, addToQueue, state } = useMusic();

  const handlePlayAlbum = () => {
    // Clear current queue and add all tracks from this album
    if (tracks.length > 0) {
      playTrack(tracks[0]);
      // Add remaining tracks to queue
      tracks.slice(1).forEach(track => addToQueue(track));
    }
  };

  const handleAddToQueue = () => {
    tracks.forEach(track => addToQueue(track));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-16 last:mb-0"
    >
      {/* Album Header with Cover */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          {/* Album Cover */}
          <motion.div
            className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-lg overflow-hidden shadow-lg flex-shrink-0 group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={coverImage}
              alt={`${title} album cover`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 128px, 160px"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
          </motion.div>

          {/* Album Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-1 h-8 rounded-full ${
                variant === "primary"
                  ? "bg-primary-500"
                  : "bg-gray-400 dark:bg-gray-500"
              }`} />
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-white">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {trackCount} tracks • David Robert
                </p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 ml-4 pl-3 border-l-2 border-gray-200 dark:border-gray-700 text-sm sm:text-base mt-3">
              {subtitle}
            </p>

            {/* Album Actions */}
            <div className="flex items-center gap-3 ml-4 pl-3 mt-4">
              <button
                onClick={handlePlayAlbum}
                className="flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-500 text-white text-sm font-medium rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>Play Album</span>
              </button>
              <button
                onClick={handleAddToQueue}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-full transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>Add to Queue</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Music Platforms */}
      <MusicPlatforms variant={variant} />

      {/* Tracks Container */}
      <div className="bg-white dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-800 p-4 sm:p-6 shadow-sm">
        {children}
      </div>
    </motion.div>
  );
}

export default function Music() {
  const { ref } = useSectionInView("Music");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[53rem] text-center leading-7 sm:leading-8 sm:mb-40 scroll-mt-28 w-full mx-auto px-4 sm:px-6 md:px-8"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="music"
    >
      <SectionHeading>My Music</SectionHeading>

      <motion.div 
        className="max-w-[42rem] mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 font-serif mb-4">
          Beyond software development and data analysis, I express my faith through music. Songs
          inspired by biblical truths and stories of hope, redemption, and God&apos;s unchanging love.
        </p>
        <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 font-serif">
          As a pianist, bassist, and producer, I create original worship music using Logic Pro and MainStage,
          crafting melodies and arrangements that bring Scripture to life through sound.
        </p>
      </motion.div>

      <div className="text-left">
        {/* First Album */}
        <section id="peace-of-god" data-section-label="Peace of God" className="scroll-mt-28">
          <AlbumCard
            title="Peace of God"
            subtitle="Songs inspired by biblical promises and God's peace"
            trackCount={peaceOfGodTracks.length}
            coverImage="/Peace of God/cover.jpg"
            variant="primary"
            tracks={peaceOfGodTracks}
          >
            {peaceOfGodTracks.map((track, index) => (
              <SimpleTrack key={track.id} track={track} index={index} />
            ))}
          </AlbumCard>
        </section>

        {/* Album Divider */}
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-4 w-full max-w-xs">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />
            <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full" />
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />
          </div>
        </div>

        {/* Second Album */}
        <section id="from-shadows-to-light" data-section-label="From Shadows to Light" className="scroll-mt-28">
          <AlbumCard
            title="From Shadows to Light"
            subtitle="Stories of struggle, redemption, and triumph grounded in Scripture"
            trackCount={shadowsToLightTracks.length}
            coverImage="/From Shadows to Light/cover.jpg"
            variant="secondary"
            tracks={shadowsToLightTracks}
          >
            {shadowsToLightTracks.map((track, index) => (
              <DetailedTrack key={track.id} track={track} index={index} />
            ))}
          </AlbumCard>
        </section>

        {/* YouTube Section - Commented out */}
        {/*
        <section id="youtube" data-section-label="YouTube" className="scroll-mt-28">
          <YouTubeSection />
        </section>
        */}
      </div>
    </motion.section>
  );
}

/*
 // YouTube Featured Videos Data
const featuredVideos = [
  {
    id: "o03OGcYzSjU",
    title: "Loyal - Lauren Daigle Instrumental",
    views: "23K views",
  },
  {
    id: "Xn8eJlsuof4",
    title: "I Will Sing - Don Moen Piano",
    views: "4.2K views",
  },
  {
    id: "D5lRHHA3SKY",
    title: "Lovin Me - Jonathan McReynolds",
    views: "2.3K views",
  },
  {
    id: "yzTcM1NXNcA",
    title: "Hills and Valleys - Tauren Wells",
    views: "1.1K views",
  },
  {
    id: "cupL4ecteIw",
    title: "God Will Make a Way - Don Moen",
    views: "1.6K views",
  },
  {
    id: "1gPwjNXwQzk",
    title: "Lingala Jam #1",
    views: "1.3K views",
  },
];
*/

// YouTube Video Card Component - Commented out
// function YouTubeVideoCard({
//   video,
//   index
// }: {
//   video: typeof featuredVideos[0];
//   index: number;
// }) {
//   const [isPlaying, setIsPlaying] = useState(false);

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay: index * 0.1 }}
//       className="group"
//     >
//       <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-900 shadow-md">
//         {isPlaying ? (
//           <iframe
//             src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
//             title={video.title}
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//             className="absolute inset-0 w-full h-full"
//           />
//         ) : (
//           <>
//             Thumbnail
//             <img
//               src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
//               alt={video.title}
//               className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//             />

//             Play Button Overlay
//             <button
//               onClick={() => setIsPlaying(true)}
//               className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors duration-200"
//               aria-label={`Play ${video.title}`}
//             >
//               <div className="w-14 h-14 sm:w-16 sm:h-16 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110">
//                 <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M8 5v14l11-7z" />
//                 </svg>
//               </div>
//             </button>
//           </>
//         )}
//       </div>

//       Video Info
//       <div className="mt-3">
//         <h4 className="font-medium text-gray-900 dark:text-white text-sm sm:text-base line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
//           {video.title}
//         </h4>
//         <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
//           {video.views}
//         </p>
//       </div>
//     </motion.div>
//   );
// }

// YouTube Section Component - Commented out
// function YouTubeSection() {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: 0.2 }}
//       className="mt-16"
//     >
//       Section Header
//       <div className="mb-8">
//         <div className="flex items-center justify-between mb-4">
//           <div className="flex items-center gap-3">
//             <div className="w-1 h-8 rounded-full bg-red-500" />
//             <div>
//               <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-white">
//                 Shepify Entertainment
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Piano instrumentals & worship covers
//               </p>
//             </div>
//           </div>

//           <a
//             href="https://www.youtube.com/@shepifyent"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-full transition-colors duration-200 shadow-sm hover:shadow-md"
//           >
//             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
//             </svg>
//             <span className="hidden sm:inline">Subscribe</span>
//           </a>
//         </div>

//         <p className="text-gray-600 dark:text-gray-300 ml-4 pl-3 border-l-2 border-gray-200 dark:border-gray-700 text-sm sm:text-base">
//           Watch piano tutorials, worship instrumentals, and more on my YouTube channel
//         </p>
//       </div>

//       Video Grid
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {featuredVideos.map((video, index) => (
//           <YouTubeVideoCard key={video.id} video={video} index={index} />
//         ))}
//       </div>

//       View More Link
//       <div className="mt-8 text-center">
//         <a
//           href="https://www.youtube.com/@shepifyent/videos"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 text-sm sm:text-base"
//         >
//           View all 35 videos
//           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//           </svg>
//         </a>
//       </div>
//     </motion.div>
//   );
// }
