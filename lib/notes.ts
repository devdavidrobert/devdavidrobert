export interface NoteSection {
  heading: string;
  text: string;
}

export interface PortfolioNote {
  slug: string;
  date: string;
  readTime: string;
  topic: string;
  title: string;
  titleSw: string;
  summary: string;
  summarySw: string;
  sections: NoteSection[];
  sectionsSw: NoteSection[];
}

export const notes: PortfolioNote[] = [
  {
    slug: "bilingual-video",
    date: "Oct 2024",
    readTime: "3 min",
    topic: "Interface design",
    title: "Designing a bilingual video experience",
    titleSw: "Kubuni uzoefu wa video wa lugha mbili",
    summary:
      "A few considerations from building the English and Kiswahili video interface for KBBL.",
    summarySw:
      "Mawazo machache kutoka kujenga mfumo wa video wa Kiingereza na Kiswahili kwa KBBL.",
    sections: [
      {
        heading: "Make language choice visible",
        text: "The KBBL video platform supports English and Kiswahili. A language choice belongs close to the content so viewers can find the version they want before starting playback.",
      },
      {
        heading: "Keep playback familiar",
        text: "A responsive video interface needs room for the player and its controls on small screens. Using a familiar player gives the language selection space without making playback harder to recognize.",
      },
      {
        heading: "Design for mobile data first",
        text: "Most Kenyan viewers watch on phones over cellular networks. Lightweight chrome, explicit poster frames, and zero autoplay save megabytes before a single second of video plays.",
      },
    ],
    sectionsSw: [
      {
        heading: "Fanya uchaguzi wa lugha uonekane wazi",
        text: "Jukwaa la video la KBBL linatumia Kiingereza na Kiswahili. Kitufe cha kubadili lugha kinapaswa kuwa karibu na maudhui ili mtazamaji achague toleo analotaka kabla ya kuanza kutazama.",
      },
      {
        heading: "Tumia kichezaji kinachofahamika",
        text: "Video kwenye simu ndogo inahitaji nafasi ya kutosha kwa vitufe vya kucheza na kusimamisha. Muundo rahisi unaipa lugha nafasi bila kumchanganya mtazamaji.",
      },
      {
        heading: "Fikiria bando la simu kwanza",
        text: "Watazamaji wengi nchini Kenya hutumia simu na mtandao wa simu. Kupunguza ukubwa wa faili na kuepuka kucheza video moja kwa moja huokoa data.",
      },
    ],
  },
  {
    slug: "campaign-interaction",
    date: "Aug 2024",
    readTime: "3 min",
    topic: "Product engineering",
    title: "Building a short campaign interaction",
    titleSw: "Kujenga mchezo mfupi wa kampeni",
    summary:
      "How a spin wheel and trivia can share one clear flow in a promotional application.",
    summarySw:
      "Jinsi gurudumu la bahati na maswali mafupi vinavyoweza kuungana katika mtiririko mmoja rahisi.",
    sections: [
      {
        heading: "Connect the steps",
        text: "The Steam Energy campaign application combines a spin wheel and trivia. Each step needs a clear next action so a visitor can understand how the game proceeds.",
      },
      {
        heading: "Design for a quick visit",
        text: "A promotional experience has to work in the time a visitor gives it. Keep instructions close to the action and make the layout usable on a phone.",
      },
      {
        heading: "Plan for weak connections",
        text: "Real-world activations happen in busy shops and outdoor events. Clear loading states and retry guards prevent a dropped signal from spoiling a winning spin.",
      },
    ],
    sectionsSw: [
      {
        heading: "Unganisha hatua kwa uwazi",
        text: "Programu ya kampeni ya Steam Energy inaunganisha gurudumu la kuzungusha na maswali. Kila hatua lazima ionyeshe hatua inayofuata bila kumwachia mtumiaji maswali.",
      },
      {
        heading: "Buni kwa ziara ya haraka",
        text: "Watu wengi hawana muda mrefu kwenye kampeni. Weka maelekezo karibu na kitufe cha kuanza na hakikisha inafanya kazi vizuri kwenye simu.",
      },
      {
        heading: "Jiandae kwa mtandao hafifu",
        text: "Kampeni za madukani hutumia mitandao inayokatika. Ujumbe wazi wa kusubiri na kujaribu tena hulinda matokeo ya mshiriki.",
      },
    ],
  },
  {
    slug: "sales-reporting",
    date: "Nov 2024",
    readTime: "4 min",
    topic: "Sales analytics",
    title: "Turning sales reports into useful context",
    titleSw: "Kubadilisha ripoti za mauzo kuwa mwongozo",
    summary:
      "A practical view of reporting, trends and forecasting from sales analysis work.",
    summarySw:
      "Mtazamo wa vitendo kuhusu ripoti, mwelekeo na utabiri katika uchambuzi wa mauzo.",
    sections: [
      {
        heading: "Start with the decision",
        text: "Sales reporting is useful when readers can connect a trend to a decision. A report can bring sales figures, customer trends and market context together for that discussion.",
      },
      {
        heading: "Explain the forecast",
        text: "Demand and revenue forecasts depend on assumptions. Stating the period and the factors behind an estimate helps the team interpret it alongside the latest results.",
      },
      {
        heading: "Variance over raw totals",
        text: "Showing KES 12.4M means very little on its own. Pairing actual revenue with target variance and channel mix tells a regional lead where to act on Monday morning.",
      },
    ],
    sectionsSw: [
      {
        heading: "Anza na uamuzi",
        text: "Ripoti ya mauzo ina maana pale msomaji anapoweza kuihusisha na uamuzi. Unganisha takwimu, mwelekeo wa wateja, na hali ya soko katika mjadala mmoja.",
      },
      {
        heading: "Eleza misingi ya utabiri",
        text: "Utabiri wa mahitaji na mapato unategemea dhana fulani. Kueleza kipindi na sababu zake husaidia timu kuelewa takwimu kwa usahihi.",
      },
      {
        heading: "Tofauti ni muhimu kuliko jumla pekee",
        text: "Namba ya mapato pekee haitoshi. Kuionyesha pamoja na lengo na njia za mauzo humwelekeza msimamizi wa eneo hatua ya kuchukua.",
      },
    ],
  },
];
