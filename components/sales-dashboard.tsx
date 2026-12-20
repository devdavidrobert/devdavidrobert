"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  channels,
  monthOrder,
  quarters,
  regions,
  syntheticSalesData,
  type Quarter,
  type Region,
} from "@/lib/sales-sample";

type SortKey = "region" | "actual" | "target" | "variance" | "conversion";

function formatKesK(value: number): string {
  if (value >= 1000) {
    return `KES ${(value / 1000).toFixed(2)}M`;
  }
  return `KES ${value.toLocaleString("en-KE")}k`;
}

export default function SalesDashboard() {
  const [selectedRegion, setSelectedRegion] = useState<"All" | Region>("All");
  const [selectedQuarter, setSelectedQuarter] = useState<"All" | Quarter>("All");
  const [sortKey, setSortKey] = useState<SortKey>("actual");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return syntheticSalesData.filter((row) => {
      if (selectedRegion !== "All" && row.region !== selectedRegion) return false;
      if (selectedQuarter !== "All" && row.quarter !== selectedQuarter) return false;
      return true;
    });
  }, [selectedRegion, selectedQuarter]);

  const summary = useMemo(() => {
    const actual = filtered.reduce((sum, r) => sum + r.actualKesK, 0);
    const target = filtered.reduce((sum, r) => sum + r.targetKesK, 0);
    const orders = filtered.reduce((sum, r) => sum + r.orders, 0);
    const converted = filtered.reduce((sum, r) => sum + r.convertedOrders, 0);
    const attainment = target > 0 ? (actual / target) * 100 : 0;
    const conversion = orders > 0 ? (converted / orders) * 100 : 0;

    // Average monthly active outlets per region+channel slice
    const distinctMonths = new Set(filtered.map((r) => r.month)).size || 1;
    const outlets = Math.round(filtered.reduce((sum, r) => sum + r.activeOutlets, 0) / distinctMonths);

    return { actual, target, attainment, conversion, outlets, orders, variance: actual - target };
  }, [filtered]);

  const monthlySeries = useMemo(() => {
    const map = new Map<string, { month: string; actual: number; target: number }>();
    for (const m of monthOrder) {
      map.set(m, { month: m, actual: 0, target: 0 });
    }
    for (const row of filtered) {
      const bucket = map.get(row.month);
      if (bucket) {
        bucket.actual += row.actualKesK;
        bucket.target += row.targetKesK;
      }
    }
    return Array.from(map.values()).filter((d) => d.actual > 0 || d.target > 0);
  }, [filtered]);

  const maxMonthly = useMemo(() => {
    const peak = Math.max(1, ...monthlySeries.flatMap((d) => [d.actual, d.target]));
    return peak * 1.12;
  }, [monthlySeries]);

  const channelMix = useMemo(() => {
    const total = summary.actual || 1;
    return channels
      .map((channel) => {
        const value = filtered
          .filter((r) => r.channel === channel)
          .reduce((sum, r) => sum + r.actualKesK, 0);
        return { channel, value, share: (value / total) * 100 };
      })
      .sort((a, b) => b.value - a.value);
  }, [filtered, summary.actual]);

  const territoryRows = useMemo(() => {
    const grouped = new Map<
      string,
      { region: Region; rep: string; actual: number; target: number; orders: number; converted: number }
    >();
    for (const row of filtered) {
      const existing = grouped.get(row.region) ?? {
        region: row.region,
        rep: row.rep,
        actual: 0,
        target: 0,
        orders: 0,
        converted: 0,
      };
      existing.actual += row.actualKesK;
      existing.target += row.targetKesK;
      existing.orders += row.orders;
      existing.converted += row.convertedOrders;
      grouped.set(row.region, existing);
    }

    const list = Array.from(grouped.values()).map((row) => ({
      ...row,
      variance: row.actual - row.target,
      attainment: row.target > 0 ? (row.actual / row.target) * 100 : 0,
      conversion: row.orders > 0 ? (row.converted / row.orders) * 100 : 0,
    }));

    return list.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "region") cmp = a.region.localeCompare(b.region);
      else cmp = a[sortKey] - b[sortKey];
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "region" ? "asc" : "desc");
    }
  };

  const exportCsv = () => {
    const headers = [
      "Month",
      "Quarter",
      "Region",
      "Rep",
      "Channel",
      "Actual_KES_k",
      "Target_KES_k",
      "Orders",
      "Converted_Orders",
      "Active_Outlets",
    ];
    const lines = [
      headers.join(","),
      ...filtered.map((r) =>
        [
          r.month,
          r.quarter,
          `"${r.region}"`,
          `"${r.rep}"`,
          `"${r.channel}"`,
          r.actualKesK,
          r.targetKesK,
          r.orders,
          r.convertedOrders,
          r.activeOutlets,
        ].join(",")
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `synthetic-sales-${selectedRegion.toLowerCase()}-${selectedQuarter.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const activeDatum = monthlySeries.find((d) => d.month === hoveredMonth) ?? null;

  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Data analysis · Synthetic sample dataset</p>
        <h1 className="page-heading">Regional sales operations report</h1>
        <p>
          An interactive reporting example built on synthetic East African beverage distribution figures (KES thousands). It demonstrates the KPI tracking, target-vs-actual variance views, channel mix, and CSV export workflows I build for commercial teams.
        </p>
      </div>

      <div className="dashboard-toolbar" role="region" aria-label="Dashboard filters">
        <div className="filter-group">
          <span className="filter-label">Region</span>
          {(["All", ...regions] as const).map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setSelectedRegion(region)}
              className={`filter-btn${selectedRegion === region ? " is-active" : ""}`}
              aria-pressed={selectedRegion === region}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <span className="filter-label">Quarter</span>
          {(["All", ...quarters] as const).map((quarter) => (
            <button
              key={quarter}
              type="button"
              onClick={() => setSelectedQuarter(quarter)}
              className={`filter-btn${selectedQuarter === quarter ? " is-active" : ""}`}
              aria-pressed={selectedQuarter === quarter}
            >
              {quarter}
            </button>
          ))}
          <button type="button" onClick={exportCsv} className="filter-btn" style={{ marginLeft: "0.35rem" }}>
            Export CSV ↓
          </button>
        </div>
      </div>

      <section className="kpi-grid" aria-label="Key metrics">
        <div className="kpi-card">
          <p className="kpi-label">Actual revenue</p>
          <p className="kpi-value">{formatKesK(summary.actual)}</p>
          <p className={`kpi-delta${summary.variance < 0 ? " is-down" : ""}`}>
            {summary.variance >= 0 ? "+" : ""}
            {formatKesK(summary.variance)} vs target
          </p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Target attainment</p>
          <p className="kpi-value">{summary.attainment.toFixed(1)}%</p>
          <p className={`kpi-delta${summary.attainment < 100 ? " is-down" : ""}`}>
            Target {formatKesK(summary.target)}
          </p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Order conversion</p>
          <p className="kpi-value">{summary.conversion.toFixed(1)}%</p>
          <p className="kpi-delta">{summary.orders.toLocaleString("en-KE")} total orders</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Avg active outlets</p>
          <p className="kpi-value">{summary.outlets.toLocaleString("en-KE")}</p>
          <p className="kpi-delta">Monthly average</p>
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="chart-card" aria-labelledby="monthly-chart-title">
          <div className="chart-header">
            <h2 id="monthly-chart-title">Monthly revenue vs target</h2>
            <div className="chart-legend">
              <span>
                <span className="legend-swatch" style={{ background: "var(--accent)" }} />
                Actual
              </span>
              <span>
                <span className="legend-swatch" style={{ background: "var(--line)" }} />
                Target
              </span>
            </div>
          </div>

          <div style={{ minHeight: "1.4rem", marginBottom: "0.5rem", fontFamily: "var(--mono)", fontSize: "0.76rem", color: "var(--muted)" }}>
            {activeDatum
              ? `${activeDatum.month}: Actual ${formatKesK(activeDatum.actual)} · Target ${formatKesK(activeDatum.target)} (${((activeDatum.actual / (activeDatum.target || 1)) * 100).toFixed(1)}%)`
              : "Hover a month bar to inspect actual vs target figures."}
          </div>

          <svg
            viewBox="0 0 640 240"
            width="100%"
            role="img"
            aria-label="Bar chart comparing monthly actual revenue and target revenue"
            style={{ display: "block" }}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = 196 - tick * 172;
              return (
                <g key={tick}>
                  <line x1="48" x2="628" y1={y} y2={y} stroke="var(--line)" strokeWidth="1" strokeDasharray={tick === 0 ? undefined : "3 3"} />
                  <text x="40" y={y + 4} textAnchor="end" fontSize="10" fill="var(--muted)" fontFamily="var(--mono)">
                    {Math.round((maxMonthly * tick) / 100) / 10}M
                  </text>
                </g>
              );
            })}

            {monthlySeries.map((datum, idx) => {
              const slotWidth = (628 - 54) / Math.max(1, monthlySeries.length);
              const xCenter = 54 + idx * slotWidth + slotWidth / 2;
              const barW = Math.min(20, Math.max(8, slotWidth * 0.34));
              const targetH = (datum.target / maxMonthly) * 172;
              const actualH = (datum.actual / maxMonthly) * 172;

              return (
                <g
                  key={datum.month}
                  onMouseEnter={() => setHoveredMonth(datum.month)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  style={{ cursor: "pointer" }}
                >
                  <rect
                    x={xCenter - barW - 1}
                    y={196 - targetH}
                    width={barW}
                    height={targetH}
                    fill="var(--line)"
                  />
                  <rect
                    x={xCenter + 1}
                    y={196 - actualH}
                    width={barW}
                    height={actualH}
                    fill={datum.actual >= datum.target ? "var(--accent)" : "var(--warm)"}
                  />
                  <text
                    x={xCenter}
                    y="218"
                    textAnchor="middle"
                    fontSize="11"
                    fill="var(--ink)"
                    fontFamily="var(--mono)"
                  >
                    {datum.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>

        <section className="chart-card" aria-labelledby="channel-chart-title">
          <div className="chart-header">
            <h2 id="channel-chart-title">Channel mix</h2>
            <span className="note-meta">Share of revenue</span>
          </div>
          <div className="channel-list">
            {channelMix.map((item) => (
              <div className="channel-row" key={item.channel}>
                <div className="channel-meta">
                  <span>{item.channel}</span>
                  <span>
                    {formatKesK(item.value)} · {item.share.toFixed(1)}%
                  </span>
                </div>
                <div className="channel-track">
                  <div className="channel-fill" style={{ width: `${item.share}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="chart-card" aria-labelledby="territory-table-title">
        <div className="chart-header">
          <h2 id="territory-table-title">Territory variance breakdown</h2>
          <span className="note-meta">Click headers to sort</span>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>
                  <button type="button" onClick={() => toggleSort("region")}>
                    Region {sortKey === "region" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                  </button>
                </th>
                <th>Rep</th>
                <th className="num">
                  <button type="button" onClick={() => toggleSort("actual")}>
                    Actual {sortKey === "actual" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                  </button>
                </th>
                <th className="num">
                  <button type="button" onClick={() => toggleSort("target")}>
                    Target {sortKey === "target" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                  </button>
                </th>
                <th className="num">
                  <button type="button" onClick={() => toggleSort("variance")}>
                    Variance {sortKey === "variance" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                  </button>
                </th>
                <th className="num">
                  <button type="button" onClick={() => toggleSort("conversion")}>
                    Conversion {sortKey === "conversion" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {territoryRows.map((row) => (
                <tr key={row.region}>
                  <td><strong>{row.region}</strong></td>
                  <td>{row.rep}</td>
                  <td className="num">{formatKesK(row.actual)}</td>
                  <td className="num">{formatKesK(row.target)}</td>
                  <td className={`num ${row.variance >= 0 ? "var-pos" : "var-neg"}`}>
                    {row.variance >= 0 ? "+" : ""}
                    {formatKesK(row.variance)}
                  </td>
                  <td className="num">{row.conversion.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <aside className="dashboard-note">
        <strong>About this sample:</strong> All names, targets, orders, and revenue numbers above are synthetic and generated solely for public portfolio demonstration — no confidential employer or client data is shown. Read the companion note on{" "}
        <Link className="text-link" href="/notes/sales-reporting">
          turning sales reports into useful context →
        </Link>
      </aside>
    </div>
  );
}
