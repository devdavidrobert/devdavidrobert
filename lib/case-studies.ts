export interface CaseStudy {
  slug: string;
  role: string;
  timeline: string;
  problem: string;
  approach: string;
  outcome: string;
  reflection: string;
}

export const caseStudies: Record<string, CaseStudy> = {
  "Gryntor Technologies": {
    slug: "gryntor-technologies",
    role: "Lead Developer & Designer",
    timeline: "2024 · Web build",
    problem:
      "A growing Kenyan technology company needed a credible web presence to present its services clearly and route prospective clients to its team.",
    approach:
      "Built a responsive Next.js App Router site with TypeScript and Tailwind CSS, organizing service offerings, value propositions, and inquiry flows into clear landing paths.",
    outcome:
      "Shipped a multi-section public website covering services, company profile, and direct contact. Add verified inquiry volume or Lighthouse metrics here once measured.",
    reflection:
      "Next time I would pair launch with structured analytics events on each inquiry CTA and capture before/after Core Web Vitals baselines.",
  },
  "Kenafric Beverages & Bottling": {
    slug: "kenafric-beverages",
    role: "Front-End Developer",
    timeline: "2024 · Corporate site",
    problem:
      "Product lines (including Steam Energy Drink), partnership requests, careers, and brand video needed to live in one cohesive destination instead of scattered channels.",
    approach:
      "Structured the information architecture around products, trade partnerships, and open roles, integrating responsive promotional video and subtle motion transitions.",
    outcome:
      "Shipped a unified corporate website giving consumers, distributors, and applicants distinct navigation paths. Add verified traffic or partnership-lead figures when available.",
    reflection:
      "I would optimize hero video delivery with adaptive bitrates and lighter poster frames to cut mobile data consumption on slower connections.",
  },
  "Steam Energy Spin & Win Quiz": {
    slug: "steam-energy-quiz",
    role: "Full-Stack Developer",
    timeline: "2024 · Campaign app",
    problem:
      "A promotional beverage campaign needed a fast, mobile-first interactive experience to engage shoppers beyond static social posts.",
    approach:
      "Combined a spin-the-wheel entry mechanic with timed trivia questions, Firebase-backed prize state, and one-tap social sharing built in React and TypeScript.",
    outcome:
      "Delivered a live, playable promotional web app ready for campaign rollout. Add total campaign plays or completion rate here after reporting.",
    reflection:
      "I would add server-side prize-cap enforcement and clearer offline retry states so weak mobile networks never interrupt a spin result.",
  },
  "KBBL Educational Video Platform": {
    slug: "kbbl-video-platform",
    role: "Front-End Developer",
    timeline: "2024 · Bilingual video UI",
    problem:
      "Promotional and educational clips needed to reach both English- and Kiswahili-speaking audiences on mobile screens without confusing navigation.",
    approach:
      "Built a clean bilingual React and TypeScript interface with prominent language selection beside an integrated Video.js player tuned for small viewports.",
    outcome:
      "Delivered a responsive video hub supporting English and Kiswahili switching without duplicating pages. Add view duration or language-split stats when tracked.",
    reflection:
      "I would add captioned WebVTT tracks and keyboard shortcuts for accessibility across noisy retail and field environments.",
  },
  "Deola Digital Solutions": {
    slug: "deola-digital-solutions",
    role: "Developer & Hosting Setup",
    timeline: "2024 · Recovery & redesign",
    problem:
      "A digital marketing agency needed its online presence recovered, refreshed, and placed on reliable hosting to support client pitches.",
    approach:
      "Rebuilt the agency site in Next.js with focused service pages, portfolio showcases, SEO metadata, and a direct inquiry form.",
    outcome:
      "Restored and relaunched the agency site under managed hosting. Add uptime or qualified-lead changes here once confirmed.",
    reflection:
      "I would introduce automated uptime checks and a lightweight CMS so the agency team can publish new client work without code deploys.",
  },
  "Kisii County House of Bishops Welfare": {
    slug: "kisii-house-of-bishops",
    role: "Lead Developer",
    timeline: "2024 · Organizational site",
    problem:
      "The welfare organization needed a clear public home to communicate its mission, governance, welfare pillars, and leadership profiles.",
    approach:
      "Structured the Next.js site around mission and vision statements, program pillars, bishop profiles, and accessible contact details.",
    outcome:
      "Shipped a responsive public site giving members and partners a single reference point for programs and leadership.",
    reflection:
      "I would confirm ongoing image sizing and add a printable program summary view for members who share updates offline.",
  },
  "KICCHI CARE Reform & Reintegration CBO": {
    slug: "kicchi-care",
    role: "Web Developer",
    timeline: "2025 · Community organization site",
    problem:
      "A registered Kisii County coalition of Children Charitable Institutions needed a credible public website to communicate its care reform and family reintegration mandate without compromising children's privacy or dignity.",
    approach:
      "Designed a safeguarding-first information architecture aligned with Article 9 of the organization's constitution — highlighting governance, registration details, alternative care pillars, and county partner contacts while omitting child counts, school names, and identifiable photography.",
    outcome:
      "Launched the official site at kicchi.org, giving statutory children's services, parishes, community leaders, and partners clear contact and mandate details.",
    reflection:
      "I would add Kiswahili and Ekegusii summaries for local community outreach and lightweight downloadable PDFs for low-bandwidth field visits.",
  },
};
