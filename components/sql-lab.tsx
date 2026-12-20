"use client";

import { useMemo, useState } from "react";
import SalesDashboard from "./sales-dashboard";
import { runSalesSql, sqlPresets } from "@/lib/sql-engine";
import { useLocale } from "@/context/locale-context";
import { copy } from "@/lib/i18n";

function formatNumber(val: string | number): string {
  if (typeof val === "number") {
    return Number.isInteger(val) ? val.toLocaleString("en-KE") : val.toFixed(1);
  }
  return val;
}

export default function SqlLab() {
  const { locale } = useLocale();
  const t = copy[locale].lab;

  const [tab, setTab] = useState<"sql" | "dashboard">("sql");
  const [activePreset, setActivePreset] = useState(sqlPresets[0].id);
  const [queryText, setQueryText] = useState(sqlPresets[0].sql);
  const [executedQuery, setExecutedQuery] = useState(sqlPresets[0].sql);

  const result = useMemo(() => runSalesSql(executedQuery), [executedQuery]);

  const activePresetMeta = sqlPresets.find((p) => p.id === activePreset);

  // Detect label column and numeric value columns for automatic SVG charting
  const chartSpec = useMemo(() => {
    if (result.error || result.rows.length === 0 || result.columns.length < 2) return null;
    const labelCol = result.columns.find((c) => typeof result.rows[0][c] === "string");
    const numCols = result.columns.filter(
      (c) => typeof result.rows[0][c] === "number" && c !== labelCol
    );
    if (!labelCol || numCols.length === 0) return null;

    const primaryCol = numCols[0];
    const secondaryCol = numCols[1] ?? null;
    const maxVal = Math.max(
      1,
      ...result.rows.flatMap((r) => [
        Number(r[primaryCol] ?? 0),
        secondaryCol ? Number(r[secondaryCol] ?? 0) : 0,
      ])
    );
    return {
      labelCol,
      primaryCol,
      secondaryCol,
      maxVal: maxVal * 1.12,
      type:
        activePresetMeta?.chartType === "line" && result.rows.length >= 4
          ? "line"
          : "bar",
    };
  }, [result, activePresetMeta]);

  const handleSelectPreset = (id: string) => {
    const preset = sqlPresets.find((p) => p.id === id);
    if (!preset) return;
    setActivePreset(id);
    setQueryText(preset.sql);
    setExecutedQuery(preset.sql);
  };

  const handleExportCsv = () => {
    if (result.error || result.rows.length === 0) return;
    const lines = [
      result.columns.join(","),
      ...result.rows.map((r) =>
        result.columns.map((c) => JSON.stringify(r[c] ?? "")).join(",")
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sales-query-${activePreset}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (tab === "dashboard") {
    return (
      <div>
        <div className="content-page" style={{ paddingBottom: 0 }}>
          <div className="segmented-bar" role="tablist" aria-label="Data lab views">
            <button
              type="button"
              role="tab"
              aria-selected={false}
              className="segmented-btn"
              onClick={() => setTab("sql")}
            >
              {t.tabSql}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={true}
              className="segmented-btn is-active"
              onClick={() => setTab("dashboard")}
            >
              {t.tabDashboard}
            </button>
          </div>
        </div>
        <SalesDashboard />
      </div>
    );
  }

  return (
    <div className="content-page">
      <div className="segmented-bar" role="tablist" aria-label="Data lab views" style={{ marginBottom: "1.75rem" }}>
        <button
          type="button"
          role="tab"
          aria-selected={true}
          className="segmented-btn is-active"
          onClick={() => setTab("sql")}
        >
          {t.tabSql}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={false}
          className="segmented-btn"
          onClick={() => setTab("dashboard")}
        >
          {t.tabDashboard}
        </button>
      </div>

      <div className="page-intro">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="page-heading">{t.heading}</h1>
        <p>{t.intro}</p>
      </div>

      <div className="sql-editor-card">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            marginBottom: "0.9rem",
          }}
        >
          <div className="filter-group">
            <span className="filter-label">{t.presetsLabel}</span>
            {sqlPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`filter-btn${activePreset === preset.id ? " is-active" : ""}`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <label htmlFor="sql-query-input" className="filter-label" style={{ display: "block", marginBottom: "0.4rem" }}>
          Table: sales (month, quarter, region, channel, rep, actual_kes_k, target_kes_k, orders, converted_orders, active_outlets)
        </label>
        <textarea
          id="sql-query-input"
          className="sql-textarea"
          spellCheck={false}
          value={queryText}
          onChange={(e) => setQueryText(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              setExecutedQuery(queryText);
            }
          }}
        />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            marginTop: "0.9rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            <button
              type="button"
              className="button-primary"
              onClick={() => setExecutedQuery(queryText)}
            >
              {t.runQuery}
            </button>
            <button
              type="button"
              className="button-secondary"
              onClick={() => handleSelectPreset(sqlPresets[0].id)}
            >
              {t.resetQuery}
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontFamily: "var(--mono)", fontSize: "0.76rem", color: "var(--muted)" }}>
            {!result.error && (
              <span>
                {result.rows.length} {t.rowsLabel} · {result.elapsedMs} ms
              </span>
            )}
            <button
              type="button"
              className="filter-btn"
              onClick={handleExportCsv}
              disabled={Boolean(result.error || result.rows.length === 0)}
            >
              {t.exportCsv} ↓
            </button>
          </div>
        </div>

        {result.error && (
          <div className="sql-error" role="alert">
            <strong>{t.errorPrefix}</strong> {result.error}
          </div>
        )}
      </div>

      {/* Auto-generated SVG Visualization */}
      {chartSpec && (
        <section className="chart-card" style={{ marginBottom: "1.5rem" }} aria-label="Query visualization">
          <div className="chart-header">
            <h2>{activePresetMeta?.label ?? "Query output"}</h2>
            <div className="chart-legend">
              <span>
                <span className="legend-swatch" style={{ background: "var(--accent)" }} />
                {chartSpec.primaryCol}
              </span>
              {chartSpec.secondaryCol && (
                <span>
                  <span className="legend-swatch" style={{ background: "var(--warm)" }} />
                  {chartSpec.secondaryCol}
                </span>
              )}
            </div>
          </div>

          <svg
            viewBox="0 0 680 250"
            width="100%"
            role="img"
            aria-label={`Chart displaying ${chartSpec.primaryCol} by ${chartSpec.labelCol}`}
            style={{ display: "block" }}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = 204 - tick * 172;
              return (
                <g key={tick}>
                  <line
                    x1="56"
                    x2="660"
                    y1={y}
                    y2={y}
                    stroke="var(--line)"
                    strokeWidth="1"
                    strokeDasharray={tick === 0 ? undefined : "3 3"}
                  />
                  <text
                    x="48"
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="var(--muted)"
                    fontFamily="var(--mono)"
                  >
                    {Math.round(chartSpec.maxVal * tick).toLocaleString("en-KE")}
                  </text>
                </g>
              );
            })}

            {chartSpec.type === "line" ? (
              <g>
                {/* Target/secondary line */}
                {chartSpec.secondaryCol && (
                  <polyline
                    fill="none"
                    stroke="var(--warm)"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    points={result.rows
                      .map((row, idx) => {
                        const x =
                          66 +
                          (idx / Math.max(1, result.rows.length - 1)) * (650 - 66);
                        const y =
                          204 - (Number(row[chartSpec.secondaryCol!] ?? 0) / chartSpec.maxVal) * 172;
                        return `${x},${y}`;
                      })
                      .join(" ")}
                  />
                )}
                {/* Primary line */}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                  points={result.rows
                    .map((row, idx) => {
                      const x =
                        66 +
                        (idx / Math.max(1, result.rows.length - 1)) * (650 - 66);
                      const y =
                        204 - (Number(row[chartSpec.primaryCol] ?? 0) / chartSpec.maxVal) * 172;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                />
                {result.rows.map((row, idx) => {
                  const x =
                    66 +
                    (idx / Math.max(1, result.rows.length - 1)) * (650 - 66);
                  const y =
                    204 - (Number(row[chartSpec.primaryCol] ?? 0) / chartSpec.maxVal) * 172;
                  return (
                    <g key={idx}>
                      <circle cx={x} cy={y} r="3.5" fill="var(--accent)" />
                      <text
                        x={x}
                        y="228"
                        textAnchor="middle"
                        fontSize="11"
                        fill="var(--muted)"
                        fontFamily="var(--mono)"
                      >
                        {String(row[chartSpec.labelCol]).slice(0, 10)}
                      </text>
                    </g>
                  );
                })}
              </g>
            ) : (
              result.rows.slice(0, 12).map((row, idx, arr) => {
                const slotW = (656 - 64) / Math.max(1, arr.length);
                const center = 64 + idx * slotW + slotW / 2;
                const barW = chartSpec.secondaryCol
                  ? Math.min(28, Math.max(10, slotW * 0.34))
                  : Math.min(44, Math.max(16, slotW * 0.56));
                const h1 = (Number(row[chartSpec.primaryCol] ?? 0) / chartSpec.maxVal) * 172;
                const h2 = chartSpec.secondaryCol
                  ? (Number(row[chartSpec.secondaryCol] ?? 0) / chartSpec.maxVal) * 172
                  : 0;

                return (
                  <g key={idx}>
                    {chartSpec.secondaryCol ? (
                      <>
                        <rect
                          x={center - barW - 2}
                          y={204 - h1}
                          width={barW}
                          height={h1}
                          rx="3"
                          fill="var(--accent)"
                        />
                        <rect
                          x={center + 2}
                          y={204 - h2}
                          width={barW}
                          height={h2}
                          rx="3"
                          fill="var(--warm)"
                        />
                      </>
                    ) : (
                      <rect
                        x={center - barW / 2}
                        y={204 - h1}
                        width={barW}
                        height={h1}
                        rx="3"
                        fill="var(--accent)"
                      />
                    )}
                    <text
                      x={center}
                      y="228"
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--ink)"
                      fontFamily="var(--mono)"
                    >
                      {String(row[chartSpec.labelCol]).slice(0, 14)}
                    </text>
                  </g>
                );
              })
            )}
          </svg>
        </section>
      )}

      {/* Results Table */}
      {!result.error && result.rows.length > 0 && (
        <section className="chart-card" aria-label="Query results table">
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  {result.columns.map((col) => (
                    <th key={col} className={typeof result.rows[0][col] === "number" ? "num" : undefined}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.rows.slice(0, 40).map((row, rIdx) => (
                  <tr key={rIdx}>
                    {result.columns.map((col) => (
                      <td
                        key={col}
                        className={typeof row[col] === "number" ? "num" : undefined}
                      >
                        {formatNumber(row[col])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <aside className="dashboard-note">
        <strong>About Mini SQL:</strong> To stay lightweight on Kenyan mobile data (no multi-megabyte WASM bundle on first visit), this runner executes a fast TypeScript Mini SQL subset over the 192-row synthetic East African beverage dataset. Supported clauses: <code>SELECT</code>, <code>FROM sales</code>, <code>WHERE</code> (<code>=</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>LIKE</code>, <code>AND</code>/<code>OR</code>), <code>GROUP BY</code>, <code>ORDER BY</code>, <code>LIMIT</code>, <code>AS</code>, and <code>SUM</code>/<code>AVG</code>/<code>COUNT</code>/<code>MIN</code>/<code>MAX</code>/<code>ROUND</code>. Joins, <code>HAVING</code>, subqueries, and window functions are not supported here.
      </aside>
    </div>
  );
}
