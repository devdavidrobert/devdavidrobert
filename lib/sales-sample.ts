export type Region = "Nairobi" | "Coast" | "Rift Valley" | "Western";
export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";
export type Channel = "General Trade" | "Modern Trade" | "Distributors" | "Direct / Events";

export interface MonthlySalesRow {
  month: string;
  quarter: Quarter;
  region: Region;
  channel: Channel;
  rep: string;
  actualKesK: number;
  targetKesK: number;
  orders: number;
  convertedOrders: number;
  activeOutlets: number;
}

export const regions: Region[] = ["Nairobi", "Coast", "Rift Valley", "Western"];
export const quarters: Quarter[] = ["Q1", "Q2", "Q3", "Q4"];
export const channels: Channel[] = [
  "General Trade",
  "Modern Trade",
  "Distributors",
  "Direct / Events",
];

// Deterministic synthetic dataset (illustrative beverage distribution figures in KES thousands)
// Used purely to demonstrate sales operations reporting, filtering, and variance tracking.
const monthDefs: Array<{ month: string; quarter: Quarter; season: number }> = [
  { month: "Jan", quarter: "Q1", season: 0.91 },
  { month: "Feb", quarter: "Q1", season: 0.96 },
  { month: "Mar", quarter: "Q1", season: 1.03 },
  { month: "Apr", quarter: "Q2", season: 0.94 },
  { month: "May", quarter: "Q2", season: 0.98 },
  { month: "Jun", quarter: "Q2", season: 1.02 },
  { month: "Jul", quarter: "Q3", season: 0.97 },
  { month: "Aug", quarter: "Q3", season: 1.05 },
  { month: "Sep", quarter: "Q3", season: 1.04 },
  { month: "Oct", quarter: "Q4", season: 1.08 },
  { month: "Nov", quarter: "Q4", season: 1.12 },
  { month: "Dec", quarter: "Q4", season: 1.24 },
];

const territorySeeds: Array<{
  region: Region;
  rep: string;
  baseTarget: number;
  attainmentBias: number;
  outlets: number;
  channelWeights: Record<Channel, number>;
}> = [
  {
    region: "Nairobi",
    rep: "A. Kamau",
    baseTarget: 4200,
    attainmentBias: 1.06,
    outlets: 380,
    channelWeights: { "General Trade": 0.36, "Modern Trade": 0.34, Distributors: 0.2, "Direct / Events": 0.1 },
  },
  {
    region: "Coast",
    rep: "F. Hassan",
    baseTarget: 2650,
    attainmentBias: 0.97,
    outlets: 240,
    channelWeights: { "General Trade": 0.41, "Modern Trade": 0.27, Distributors: 0.22, "Direct / Events": 0.1 },
  },
  {
    region: "Rift Valley",
    rep: "D. Kiprop",
    baseTarget: 2300,
    attainmentBias: 1.03,
    outlets: 215,
    channelWeights: { "General Trade": 0.44, "Modern Trade": 0.19, Distributors: 0.3, "Direct / Events": 0.07 },
  },
  {
    region: "Western",
    rep: "M. Otieno",
    baseTarget: 1900,
    attainmentBias: 0.93,
    outlets: 185,
    channelWeights: { "General Trade": 0.48, "Modern Trade": 0.14, Distributors: 0.32, "Direct / Events": 0.06 },
  },
];

function deterministicWave(index: number): number {
  return Math.sin(index * 1.37) * 0.055 + Math.cos(index * 0.83) * 0.03;
}

export const syntheticSalesData: MonthlySalesRow[] = (() => {
  const rows: MonthlySalesRow[] = [];
  let cursor = 1;

  for (const m of monthDefs) {
    for (const t of territorySeeds) {
      for (const ch of channels) {
        const wave = deterministicWave(cursor++);
        const targetKesK = Math.round(t.baseTarget * m.season * t.channelWeights[ch]);
        const actualKesK = Math.round(targetKesK * (t.attainmentBias + wave));
        const orders = Math.max(12, Math.round((targetKesK / 18) * (1 + wave * 0.5)));
        const convRate = Math.min(0.95, Math.max(0.62, 0.78 + (t.attainmentBias - 1) * 1.2 + wave * 0.6));
        const convertedOrders = Math.round(orders * convRate);
        const activeOutlets = Math.max(6, Math.round(t.outlets * t.channelWeights[ch] * (0.94 + m.season * 0.06)));

        rows.push({
          month: m.month,
          quarter: m.quarter,
          region: t.region,
          channel: ch,
          rep: t.rep,
          actualKesK,
          targetKesK,
          orders,
          convertedOrders,
          activeOutlets,
        });
      }
    }
  }

  return rows;
})();

export const monthOrder = monthDefs.map((m) => m.month);
