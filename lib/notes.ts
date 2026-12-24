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
  summary: string;
  sections: NoteSection[];
}

export const notes: PortfolioNote[] = [
  {
    slug: "sales-reporting",
    date: "Nov 2024",
    readTime: "4 min",
    topic: "Sales analytics",
    title: "Turning sales reports into useful context",
    summary:
      "A practical view of reporting, trends and forecasting from sales analysis work.",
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
        text: "Showing a revenue total means very little on its own. Pairing actual revenue with target variance and channel mix tells a regional lead where to act on Monday morning.",
      },
    ],
  },
];
