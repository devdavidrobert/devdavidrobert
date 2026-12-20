import { syntheticSalesData, type MonthlySalesRow } from "./sales-sample";

export interface SqlPreset {
  id: string;
  label: string;
  sql: string;
  chartType?: "bar" | "line";
}

export const sqlPresets: SqlPreset[] = [
  {
    id: "revenue-by-region",
    label: "Revenue by region",
    chartType: "bar",
    sql: `SELECT region,
  SUM(actual_kes_k) AS actual_kes_k,
  SUM(target_kes_k) AS target_kes_k,
  ROUND(AVG(converted_orders * 100.0 / orders), 1) AS conv_pct
FROM sales
GROUP BY region
ORDER BY actual_kes_k DESC;`,
  },
  {
    id: "monthly-trend",
    label: "Monthly trend",
    chartType: "line",
    sql: `SELECT month,
  SUM(actual_kes_k) AS actual_kes_k,
  SUM(target_kes_k) AS target_kes_k
FROM sales
GROUP BY month;`,
  },
  {
    id: "channel-mix",
    label: "Channel mix",
    chartType: "bar",
    sql: `SELECT channel,
  SUM(actual_kes_k) AS revenue_kes_k,
  SUM(orders) AS total_orders
FROM sales
GROUP BY channel
ORDER BY revenue_kes_k DESC;`,
  },
  {
    id: "nairobi-q4",
    label: "Nairobi Q4 detail",
    chartType: "bar",
    sql: `SELECT channel,
  SUM(actual_kes_k) AS actual_kes_k,
  SUM(target_kes_k) AS target_kes_k
FROM sales
WHERE region = 'Nairobi' AND quarter = 'Q4'
GROUP BY channel
ORDER BY actual_kes_k DESC;`,
  },
  {
    id: "top-reps",
    label: "Top reps by variance",
    chartType: "bar",
    sql: `SELECT rep,
  region,
  SUM(actual_kes_k) AS actual_kes_k,
  SUM(target_kes_k) AS target_kes_k
FROM sales
GROUP BY rep, region
ORDER BY actual_kes_k DESC
LIMIT 4;`,
  },
];

type FlatRow = Record<string, string | number>;

const monthRank: Record<string, number> = {
  Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
  Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12,
};

function toFlatRow(r: MonthlySalesRow): FlatRow {
  return {
    month: r.month,
    quarter: r.quarter,
    region: r.region,
    channel: r.channel,
    rep: r.rep,
    actual_kes_k: r.actualKesK,
    target_kes_k: r.targetKesK,
    orders: r.orders,
    converted_orders: r.convertedOrders,
    active_outlets: r.activeOutlets,
  };
}

export interface SqlResult {
  columns: string[];
  rows: FlatRow[];
  elapsedMs: number;
  error?: string;
}

function splitTopLevelCommas(str: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function evaluateWhere(row: FlatRow, whereClause: string): boolean {
  const orGroups = whereClause.split(/\s+OR\s+/i);
  return orGroups.some((group) => {
    const andConds = group.split(/\s+AND\s+/i);
    return andConds.every((cond) => {
      const m = cond.trim().match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*(=|!=|<>|>=|<=|>|<|LIKE)\s*(.+)$/i);
      if (!m) return true;
      const [, col, op, rawVal] = m;
      const rowVal = row[col.toLowerCase()];
      const cleaned = rawVal.trim().replace(/^['"]|['"]$/g, "");
      const numVal = Number(cleaned);
      const upperOp = op.toUpperCase();

      if (rowVal === undefined) return false;
      if (upperOp === "LIKE") {
        const pattern = new RegExp("^" + cleaned.replace(/%/g, ".*").replace(/_/g, ".") + "$", "i");
        return pattern.test(String(rowVal));
      }
      if (typeof rowVal === "number" && !Number.isNaN(numVal)) {
        if (upperOp === "=") return rowVal === numVal;
        if (upperOp === "!=" || upperOp === "<>") return rowVal !== numVal;
        if (upperOp === ">") return rowVal > numVal;
        if (upperOp === ">=") return rowVal >= numVal;
        if (upperOp === "<") return rowVal < numVal;
        if (upperOp === "<=") return rowVal <= numVal;
      }
      const sRow = String(rowVal).toLowerCase();
      const sVal = cleaned.toLowerCase();
      if (upperOp === "=") return sRow === sVal;
      if (upperOp === "!=" || upperOp === "<>") return sRow !== sVal;
      return false;
    });
  });
}

function computeAggregate(expr: string, groupRows: FlatRow[]): string | number {
  const trimmed = expr.trim();

  // ROUND(AVG(converted_orders * 100.0 / orders), n)
  const roundMatch = trimmed.match(/^ROUND\((.+),\s*(\d+)\)$/i);
  if (roundMatch) {
    const inner = computeAggregate(roundMatch[1], groupRows);
    const digits = Number(roundMatch[2]);
    return typeof inner === "number" ? Number(inner.toFixed(digits)) : inner;
  }

  // SUM(col)
  const sumMatch = trimmed.match(/^SUM\(([a-zA-Z0-9_]+)\)$/i);
  if (sumMatch) {
    const col = sumMatch[1].toLowerCase();
    return groupRows.reduce((acc, r) => acc + Number(r[col] ?? 0), 0);
  }

  // AVG(converted_orders * 100.0 / orders) or AVG(col)
  const avgRatioMatch = trimmed.match(/^AVG\(([a-zA-Z0-9_]+)\s*\*\s*([\d.]+)\s*\/\s*([a-zA-Z0-9_]+)\)$/i);
  if (avgRatioMatch) {
    const [, numCol, factor, denCol] = avgRatioMatch;
    const total = groupRows.reduce((acc, r) => {
      const den = Number(r[denCol.toLowerCase()] ?? 0);
      if (!den) return acc;
      return acc + (Number(r[numCol.toLowerCase()] ?? 0) * Number(factor)) / den;
    }, 0);
    return groupRows.length ? Number((total / groupRows.length).toFixed(2)) : 0;
  }

  const avgMatch = trimmed.match(/^AVG\(([a-zA-Z0-9_]+)\)$/i);
  if (avgMatch) {
    const col = avgMatch[1].toLowerCase();
    const total = groupRows.reduce((acc, r) => acc + Number(r[col] ?? 0), 0);
    return groupRows.length ? Number((total / groupRows.length).toFixed(1)) : 0;
  }

  // COUNT(*) or COUNT(col)
  if (/^COUNT\(.+\)$/i.test(trimmed)) {
    return groupRows.length;
  }

  // MAX(col)
  const maxMatch = trimmed.match(/^MAX\(([a-zA-Z0-9_]+)\)$/i);
  if (maxMatch) {
    const col = maxMatch[1].toLowerCase();
    return Math.max(...groupRows.map((r) => Number(r[col] ?? 0)));
  }

  // MIN(col)
  const minMatch = trimmed.match(/^MIN\(([a-zA-Z0-9_]+)\)$/i);
  if (minMatch) {
    const col = minMatch[1].toLowerCase();
    return Math.min(...groupRows.map((r) => Number(r[col] ?? 0)));
  }

  // Variance shorthand: SUM(actual_kes_k) - SUM(target_kes_k)
  const diffMatch = trimmed.match(/^SUM\(([a-zA-Z0-9_]+)\)\s*-\s*SUM\(([a-zA-Z0-9_]+)\)$/i);
  if (diffMatch) {
    const a = groupRows.reduce((acc, r) => acc + Number(r[diffMatch[1].toLowerCase()] ?? 0), 0);
    const b = groupRows.reduce((acc, r) => acc + Number(r[diffMatch[2].toLowerCase()] ?? 0), 0);
    return a - b;
  }

  const plainCol = trimmed.toLowerCase();
  return groupRows[0]?.[plainCol] ?? "";
}

export function runSalesSql(rawSql: string): SqlResult {
  const start = performance.now();
  const normalized = rawSql.replace(/;+\s*$/, "").replace(/\s+/g, " ").trim();

  if (!normalized.toUpperCase().startsWith("SELECT ")) {
    return {
      columns: [],
      rows: [],
      elapsedMs: 0,
      error: "Queries must begin with SELECT on the `sales` table.",
    };
  }

  const match = normalized.match(
    /^SELECT\s+(.+?)\s+FROM\s+sales(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i
  );

  if (!match) {
    return {
      columns: [],
      rows: [],
      elapsedMs: 0,
      error: "Could not parse query. Example: SELECT region, SUM(actual_kes_k) AS revenue FROM sales GROUP BY region ORDER BY revenue DESC",
    };
  }

  const [, selectClause, whereClause, groupClause, orderClause, limitClause] = match;
  let working: FlatRow[] = syntheticSalesData.map(toFlatRow);

  if (whereClause) {
    working = working.filter((r) => evaluateWhere(r, whereClause));
  }

  const selectItems = splitTopLevelCommas(selectClause).map((item) => {
    const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
    if (aliasMatch) {
      return { expr: aliasMatch[1].trim(), alias: aliasMatch[2].toLowerCase() };
    }
    const clean = item.trim();
    return { expr: clean, alias: clean.toLowerCase() };
  });

  const isStar = selectItems.length === 1 && selectItems[0].expr === "*";
  const hasAgg = selectItems.some((s) => /\b(SUM|AVG|COUNT|MAX|MIN|ROUND)\s*\(/i.test(s.expr));

  let resultRows: FlatRow[] = [];
  let columns: string[] = [];

  if (groupClause || hasAgg) {
    const groupCols = groupClause
      ? groupClause.split(",").map((c) => c.trim().toLowerCase())
      : [];

    const buckets = new Map<string, FlatRow[]>();
    if (groupCols.length === 0) {
      buckets.set("__all__", working);
    } else {
      for (const row of working) {
        const key = groupCols.map((c) => String(row[c] ?? "")).join("||");
        const bucket = buckets.get(key) ?? [];
        bucket.push(row);
        buckets.set(key, bucket);
      }
    }

    columns = selectItems.map((s) => s.alias);
    buckets.forEach((groupRows) => {
      const out: FlatRow = {};
      for (const item of selectItems) {
        out[item.alias] = computeAggregate(item.expr, groupRows);
      }
      resultRows.push(out);
    });

    // Preserve natural Jan..Dec order when grouping by month without explicit ORDER BY
    if (!orderClause && groupCols.length === 1 && groupCols[0] === "month") {
      resultRows.sort(
        (a, b) => (monthRank[String(a.month)] ?? 99) - (monthRank[String(b.month)] ?? 99)
      );
    }
  } else if (isStar) {
    columns = Object.keys(working[0] ?? toFlatRow(syntheticSalesData[0]));
    resultRows = working;
  } else {
    columns = selectItems.map((s) => s.alias);
    resultRows = working.map((row) => {
      const out: FlatRow = {};
      for (const item of selectItems) {
        out[item.alias] = row[item.expr.toLowerCase()] ?? "";
      }
      return out;
    });
  }

  if (orderClause) {
    const orderMatch = orderClause.trim().match(/^([a-zA-Z0-9_()]+)(?:\s+(ASC|DESC))?$/i);
    if (orderMatch) {
      const key = orderMatch[1].toLowerCase();
      const dir = (orderMatch[2] ?? "ASC").toUpperCase() === "DESC" ? -1 : 1;
      resultRows.sort((a, b) => {
        const av = a[key];
        const bv = b[key];
        if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
        if (key === "month") {
          return ((monthRank[String(av)] ?? 99) - (monthRank[String(bv)] ?? 99)) * dir;
        }
        return String(av ?? "").localeCompare(String(bv ?? "")) * dir;
      });
    }
  }

  if (limitClause) {
    resultRows = resultRows.slice(0, Math.max(0, Number(limitClause)));
  }

  const elapsedMs = Math.max(0.2, Number((performance.now() - start).toFixed(2)));
  return { columns, rows: resultRows, elapsedMs };
}
