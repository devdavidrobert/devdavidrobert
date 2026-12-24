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
      "Shipped a multi-section public website covering services, company profile, and direct client inquiries.",
    reflection:
      "Next time I would pair launch with structured analytics events on each inquiry CTA and capture before/after Core Web Vitals baselines.",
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
      "Restored and relaunched the agency site under managed hosting with updated service pages and contact workflows.",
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
