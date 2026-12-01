import { useEffect, useState } from "react";
import Papa from "papaparse";

export const FILING_STATUSES = {
  s: "Single",
  mj: "Married filing jointly",
  ms: "Married filing separately",
  h: "Head of household",
};

// Federal standard deduction (under age 65, not blind).
export const STANDARD_DEDUCTION = {
  2024: { s: 14600, ms: 14600, mj: 29200, h: 21900 },
  2025: { s: 15750, ms: 15750, mj: 31500, h: 23625 },
  2026: { s: 16100, ms: 16100, mj: 32200, h: 24150 },
};

// Loads public/tax_bracket.csv. Each CSV row is a bracket's UPPER bound
// (blank = no upper bound) and its rate, e.g. "2025,s,11925,10%".
// Returns { [year]: { [status]: [{ from, to, rate }] } } sorted by bracket.
export function useTaxBrackets() {
  const [state, setState] = useState({ data: null, error: null });

  useEffect(() => {
    let cancelled = false;
    Papa.parse(`${process.env.PUBLIC_URL || ""}/tax_bracket.csv`, {
      header: true,
      download: true,
      skipEmptyLines: true,
      complete: ({ data }) => {
        if (!cancelled) setState({ data: buildBrackets(data), error: null });
      },
      error: (err) => !cancelled && setState({ data: null, error: err.message || String(err) }),
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

export function buildBrackets(rows) {
  const grouped = {};
  rows.forEach((r) => {
    const year = String(r.year).trim();
    const status = String(r.file_status).trim();
    const upper = r.taxable_income === "" || r.taxable_income == null ? Infinity : Number(r.taxable_income);
    const rate = parseFloat(r.tax_rate) / 100; // "22%" -> 0.22
    ((grouped[year] ||= {})[status] ||= []).push({ to: upper, rate });
  });

  Object.values(grouped).forEach((byStatus) =>
    Object.keys(byStatus).forEach((status) => {
      const sorted = byStatus[status].sort((a, b) => a.rate - b.rate);
      byStatus[status] = sorted.map((b, i) => ({ ...b, from: i === 0 ? 0 : sorted[i - 1].to }));
    })
  );
  return grouped;
}

// Progressive tax on `income` given brackets [{ from, to, rate }].
export function computeTax(income, brackets) {
  const breakdown = brackets.map((b) => {
    const taxed = Math.max(0, Math.min(income, b.to) - b.from);
    return { ...b, taxed, tax: taxed * b.rate };
  });
  const total = breakdown.reduce((s, b) => s + b.tax, 0);
  const marginal = breakdown.find((b) => income <= b.to)?.rate ?? 0;
  return { total, breakdown, marginal };
}
