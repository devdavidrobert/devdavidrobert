export interface NowItem {
  label: string;
  labelSw: string;
  title: string;
  detail: string;
  detailSw: string;
  meta: string;
}

export const nowItems: NowItem[] = [
  {
    label: "Building",
    labelSw: "Ninajenga",
    title: "Internal sales ops workflows",
    detail:
      "Streamlining territory CRM hygiene, target tracking, and weekly performance summaries for commercial reviews at Kenafric Beverages.",
    detailSw:
      "Kuboresha utunzaji wa CRM, ufuatiliaji wa malengo, na ripoti za kila wiki za mauzo katika Kenafric Beverages.",
    meta: "SQL · Python · Spreadsheets · Next.js",
  },
  {
    label: "Designing",
    labelSw: "Ninabuni",
    title: "From Shadows to Light (web edition)",
    detail:
      "Refining this portfolio around performance budgets, bilingual EN/SW notes, and audio visuals that stay light on Kenyan mobile networks.",
    detailSw:
      "Kuboresha tovuti hii kwa kasi, lugha mbili (EN/SW), na sauti inayokwenda vizuri kwenye mitandao ya simu.",
    meta: "Next.js 16 · Web Audio · View Transitions",
  },
  {
    label: "Reading",
    labelSw: "Ninasoma",
    title: "Storytelling with Data",
    detail:
      "Revisiting Cole Nussbaumer Knaflic's principles on cutting chart clutter so leaders see the insight before the gridlines.",
    detailSw:
      "Kurejelea mbinu za Cole Nussbaumer Knaflic za kurahisisha chati ili maana ionekane mara moja.",
    meta: "Data visualization",
  },
  {
    label: "Listening & Playing",
    labelSw: "Ninasikiliza na Kupiga",
    title: "Late-night upright piano sketches",
    detail:
      "Re-voicing chords from Peace of God and writing softer acoustic arrangements for dawn rehearsals.",
    detailSw:
      "Kujifunza mipangilio mipya ya piano kutoka albamu ya Peace of God kwa ajili ya mazoezi ya asubuhi.",
    meta: "Piano · Bass · Shepify Entertainment",
  },
];

export const dailyVerses = [
  {
    reference: "Psalm 30:5",
    text: "Weeping may stay for the night, but rejoicing comes in the morning.",
    textSw: "Kilio huja wakati wa usiku, lakini furaha huja asubuhi.",
    trackId: "shadows-to-light-1",
    trackTitle: "Valley of Tears",
    albumId: "from-shadows-to-light",
  },
  {
    reference: "Philippians 4:6–7",
    text: "The peace of God, which transcends all understanding, will guard your hearts and your minds.",
    textSw: "Amani ya Mungu, ipitayo akili zote, itawahifadhi mioyo yenu na nia zenu.",
    trackId: "peace-of-god-1",
    trackTitle: "Peace of God",
    albumId: "peace-of-god",
  },
  {
    reference: "Psalm 139:12",
    text: "Even the darkness will not be dark to you; the night will shine like the day.",
    textSw: "Giza halikufichi kitu; usiku huangaza kama mchana.",
    trackId: "shadows-to-light-10",
    trackTitle: "Light in the Prison",
    albumId: "from-shadows-to-light",
  },
  {
    reference: "Isaiah 61:3",
    text: "To bestow on them a crown of beauty instead of ashes, the oil of joy instead of mourning.",
    textSw: "Kuwapa taji ya uzuri badala ya majivu, mafuta ya furaha badala ya maombolezo.",
    trackId: "shadows-to-light-9",
    trackTitle: "Oil of Gladness",
    albumId: "from-shadows-to-light",
  },
  {
    reference: "1 Kings 19:12",
    text: "After the fire came a gentle whisper.",
    textSw: "Baada ya moto ilikuja sauti ndogo ya utulivu.",
    trackId: "shadows-to-light-3",
    trackTitle: "Whispers in the Storm",
    albumId: "from-shadows-to-light",
  },
  {
    reference: "Hebrews 6:19",
    text: "We have this hope as an anchor for the soul, firm and secure.",
    textSw: "Tuna tumaini hili kama nanga ya roho, imara na salama.",
    trackId: "shadows-to-light-5",
    trackTitle: "Eternal Anchor",
    albumId: "from-shadows-to-light",
  },
  {
    reference: "Isaiah 43:19",
    text: "See, I am doing a new thing! I am making a way in the wilderness and streams in the wasteland.",
    textSw: "Tazama, ninatenda jambo jipya! Nitafanya njia jangwani na mito nyikani.",
    trackId: "shadows-to-light-6",
    trackTitle: "Wilderness Road",
    albumId: "from-shadows-to-light",
  },
];

export function getVerseOfTheDay() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return dailyVerses[dayOfYear % dailyVerses.length];
}
