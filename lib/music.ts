import type { Track } from "@/context/music-context";

const audioBaseUrl = (process.env.NEXT_PUBLIC_AUDIO_BASE_URL || "").replace(/\/+$/, "");

/**
 * Resolves album audio and cover paths against NEXT_PUBLIC_AUDIO_BASE_URL when set,
 * making it straightforward to serve MP3s from Cloudflare R2, Vercel Blob, or Bunny CDN.
 */
export function resolveMediaUrl(path: string): string {
  const encodedPath = path
    .split("/")
    .map((segment) => (segment ? encodeURIComponent(segment) : ""))
    .join("/");
  if (!audioBaseUrl) return encodedPath;
  return `${audioBaseUrl}${encodedPath.startsWith("/") ? "" : "/"}${encodedPath}`;
}

export interface StreamingPlatform {
  name: string;
  url: string;
}

export interface Album {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  genre: string;
  coverImage: string;
  productionNote: string;
  tracks: Track[];
  streamingLinks: StreamingPlatform[];
}

export const peaceOfGodTracks: Track[] = [
  {
    id: "peace-of-god-1",
    title: "Peace of God",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Philippians 4:6-7",
    verse:
      "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
    audioFile: resolveMediaUrl("/Peace of God/Peace of God.mp3"),
  },
  {
    id: "peace-of-god-2",
    title: "Plans for Hope",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Jeremiah 29:11",
    verse:
      "'For I know the plans I have for you,' declares the Lord, 'plans to prosper you and not to harm you, plans to give you hope and a future.'",
    audioFile: resolveMediaUrl("/Peace of God/Plan for Hope.mp3"),
  },
  {
    id: "peace-of-god-3",
    title: "Strength in Fear",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Isaiah 41:10",
    verse:
      "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
    audioFile: resolveMediaUrl("/Peace of God/Strength in Fear.mp3"),
  },
  {
    id: "peace-of-god-4",
    title: "Shepherd's Path",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Psalm 23:1-4",
    verse:
      "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul. He guides me along the right paths for his name's sake. Even though I walk through the darkest valley, I will fear no evil, for you are with me.",
    audioFile: resolveMediaUrl("/Peace of God/Shephard's Path.mp3"),
  },
  {
    id: "peace-of-god-5",
    title: "Trust the Way",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Proverbs 3:5-6",
    verse:
      "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    audioFile: resolveMediaUrl("/Peace of God/Trust the Way.mp3"),
  },
  {
    id: "peace-of-god-6",
    title: "Love Endures",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "1 Corinthians 13:4-7",
    verse:
      "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs. Love does not delight in evil but rejoices with the truth. It always protects, always trusts, always hopes, always perseveres.",
    audioFile: resolveMediaUrl("/Peace of God/Love Endures.mp3"),
  },
  {
    id: "peace-of-god-7",
    title: "All Things Good",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Romans 8:28",
    verse:
      "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
    audioFile: resolveMediaUrl("/Peace of God/All Things Good.mp3"),
  },
  {
    id: "peace-of-god-8",
    title: "Through Him",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Philippians 4:13",
    verse: "I can do all this through him who gives me strength.",
    audioFile: resolveMediaUrl("/Peace of God/Through Him.mp3"),
  },
  {
    id: "peace-of-god-9",
    title: "Strong and Courageous",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "Joshua 1:9",
    verse:
      "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    audioFile: resolveMediaUrl("/Peace of God/Strong and Courageous.mp3"),
  },
  {
    id: "peace-of-god-10",
    title: "Eternal Love",
    artist: "David Robert",
    album: "Peace of God",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    inspiration: "John 3:16",
    verse:
      "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    audioFile: resolveMediaUrl("/Peace of God/Eternal Love.mp3"),
  },
];

export const shadowsToLightTracks: Track[] = [
  {
    id: "shadows-to-light-1",
    title: "Valley of Tears",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "A young mother overwhelmed by loss and isolation wanders through a metaphorical 'valley' of despair. She cries out to God in her darkest night and emerges with renewed strength as dawn breaks.",
    bibleGrounding: "Psalm 23:4, Psalm 30:5",
    styling: "Slow-building acoustic ballad with gentle piano and strings",
    persona: "A weary parent sharing a bedside testimony",
    audioFile: resolveMediaUrl("/From Shadows to Light/Valley of Tears.mp3"),
  },
  {
    id: "shadows-to-light-2",
    title: "Chains Broken Free",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "A prisoner's journal following a man trapped in cycles of addiction. Through Scripture and prayer, he experiences liberation and helps others break their own chains.",
    bibleGrounding: "Galatians 5:1, Isaiah 61:1",
    styling: "Mid-tempo rock-infused worship with driving guitars",
    persona: "A reformed rebel recounting his turnaround",
    audioFile: resolveMediaUrl("/From Shadows to Light/Chains Broken Free.mp3"),
  },
  {
    id: "shadows-to-light-3",
    title: "Whispers in the Storm",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "A sailor's log during a fierce sea storm. Amid crashing waves, he hears God's quiet voice guiding him to safe harbor, finding peace that surpasses understanding.",
    bibleGrounding: "1 Kings 19:11-12, Philippians 4:6-7",
    styling: "Atmospheric folk with ambient sounds layered over acoustic guitar",
    persona: "An anxious wanderer whispering from a weathered diary",
    audioFile: resolveMediaUrl("/From Shadows to Light/Whispers in the Storm.mp3"),
  },
  {
    id: "shadows-to-light-4",
    title: "Rise from the Ashes",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "A business owner whose dreams crumble in failure and betrayal. From the 'ashes' of ruin, she rebuilds by surrendering to God's plan, emerging stronger like a phoenix.",
    bibleGrounding: "Isaiah 61:3, Romans 8:28",
    styling: "Upbeat contemporary Christian pop with synth elements",
    persona: "A resilient dreamer sharing her comeback story",
    audioFile: resolveMediaUrl("/From Shadows to Light/Rise from the Ashes.mp3"),
  },
  {
    id: "shadows-to-light-5",
    title: "Eternal Anchor",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "An elder's reflection on a lifetime of battles with doubt and hardship, anchoring in God's unchanging love. A vision of heaven's hope closes the journey.",
    bibleGrounding: "Hebrews 6:19, Revelation 21:4",
    styling: "Hymn-like gospel with choir backups and piano",
    persona: "A wise elder imparting legacy wisdom",
    audioFile: resolveMediaUrl("/From Shadows to Light/Eternal Anchor.mp3"),
  },
  {
    id: "shadows-to-light-6",
    title: "Wilderness Road",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "A journey through the wilderness represents life's challenges, learning to trust God's guidance even when the path seems unclear.",
    bibleGrounding: "Exodus 13:21-22, Isaiah 43:19",
    styling: "Folk-inspired acoustic with gentle guitar melodies",
    persona: "A weary traveler finding strength in the journey",
    audioFile: resolveMediaUrl("/From Shadows to Light/Wilderness Road.mp3"),
  },
  {
    id: "shadows-to-light-7",
    title: "The Prodigal's Return",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "The story of a wayward soul who leaves home seeking fulfillment, only to find emptiness and return to the loving arms of their Heavenly Father.",
    bibleGrounding: "Luke 15:11-32, Jeremiah 31:3",
    styling: "Ballad with emotive vocals and orchestral elements",
    persona: "A humbled wanderer with a repentant heart",
    audioFile: resolveMediaUrl("/From Shadows to Light/The Prodigal's Return.mp3"),
  },
  {
    id: "shadows-to-light-8",
    title: "Overcomer's Crown",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "Celebrating the victory that comes through perseverance in faith, reminding us that our struggles produce strength and eternal reward.",
    bibleGrounding: "James 1:12, 2 Timothy 4:7-8",
    styling: "Uplifting anthem with powerful vocals and choir harmonies",
    persona: "A victorious warrior sharing their testimony",
    audioFile: resolveMediaUrl("/From Shadows to Light/Overcomer's Crown.mp3"),
  },
  {
    id: "shadows-to-light-9",
    title: "Oil of Gladness",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "Finding joy and healing through God's comfort, replacing mourning with gladness and despair with hope.",
    bibleGrounding: "Isaiah 61:3, Psalm 45:7",
    styling: "Worshipful ballad with smooth melodies",
    persona: "A healed heart expressing gratitude",
    audioFile: resolveMediaUrl("/From Shadows to Light/Oil of Gladness.mp3"),
  },
  {
    id: "shadows-to-light-10",
    title: "Light in the Prison",
    artist: "David Robert",
    album: "From Shadows to Light",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    summary:
      "Even in our darkest moments of confinement, God's light shines through, bringing freedom and hope.",
    bibleGrounding: "Psalm 139:11-12, Isaiah 42:7",
    styling: "Introspective acoustic piece with subtle light instrumentation",
    persona: "A prisoner finding freedom in God's presence",
    audioFile: resolveMediaUrl("/From Shadows to Light/Light in the Prison.mp3"),
  },
];

// Add verified streaming platform URLs here when releases are published.
export const albums: Album[] = [
  {
    id: "peace-of-god",
    title: "Peace of God",
    subtitle: "Ten worship songs written around biblical promises of peace, strength, and hope.",
    year: "2024",
    genre: "Christian Worship",
    coverImage: resolveMediaUrl("/Peace of God/cover.jpg"),
    productionNote: "Scripture-grounded lyrics and arrangements.",
    tracks: peaceOfGodTracks,
    streamingLinks: [],
  },
  {
    id: "from-shadows-to-light",
    title: "From Shadows to Light",
    subtitle: "Narrative songs exploring struggle, redemption, and perseverance grounded in Scripture.",
    year: "2024",
    genre: "Christian Worship",
    coverImage: resolveMediaUrl("/From Shadows to Light/cover.jpg"),
    productionNote: "Concept narratives paired with style and voice-persona production notes.",
    tracks: shadowsToLightTracks,
    streamingLinks: [],
  },
];

export const shepifyYouTubeUrl = "https://www.youtube.com/@shepifyent";
