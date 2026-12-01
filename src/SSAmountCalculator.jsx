import { useState } from "react";
import { PageHeader, Card, Field, MoneyInput, Stat, formatCurrency } from "./ui.jsx";

// PIA bend points published by SSA (by year of first eligibility, age 62).
const BEND_POINTS = {
  2025: [1226, 7391],
  2026: [1286, 7749],
};

export function computePIA(aime, [b1, b2]) {
  const tiers = [
    { label: `90% of first ${formatCurrency(b1)}`, rate: 0.9, amount: Math.min(aime, b1) },
    { label: `32% of ${formatCurrency(b1)} – ${formatCurrency(b2)}`, rate: 0.32, amount: Math.max(0, Math.min(aime, b2) - b1) },
    { label: `15% above ${formatCurrency(b2)}`, rate: 0.15, amount: Math.max(0, aime - b2) },
  ].map((t) => ({ ...t, benefit: t.amount * t.rate }));
  // SSA rounds the PIA down to the next lower dime.
  const pia = Math.floor(tiers.reduce((s, t) => s + t.benefit, 0) * 10) / 10;
  return { tiers, pia };
}

function SSAmountCalculator() {
  const [year, setYear] = useState(2026);
  const [annual, setAnnual] = useState("90000");

  const aime = Math.floor((Number(annual) || 0) / 12);
  const { tiers, pia } = computePIA(aime, BEND_POINTS[year]);

  return (
    <div>
      <PageHeader eyebrow="Retirement · Calculator" title="Social Security amount (PIA)">
        Estimate your Primary Insurance Amount — the monthly benefit you receive if you claim at
        full retirement age.
      </PageHeader>

      <div className="layout-sidebar">
        <Card title="Your earnings">
          <div className="form">
            <Field label="Year you turn 62">
              <div className="segmented">
                {Object.keys(BEND_POINTS).map((y) => (
                  <button key={y} className={Number(y) === year ? "is-selected" : ""} onClick={() => setYear(Number(y))}>
                    {y}
                  </button>
                ))}
              </div>
            </Field>
            <Field
              label="Average indexed annual earnings"
              hint="Average of your highest 35 years, after wage indexing (zeros count if you worked fewer than 35)."
            >
              <MoneyInput value={annual} onChange={setAnnual} step="1000" />
            </Field>
          </div>
        </Card>

        <div className="stack">
          <div className="stats">
            <Stat label="AIME" value={formatCurrency(aime)} />
            <Stat label="Monthly PIA" value={formatCurrency(pia, 2)} highlight />
            <Stat label="Annual at FRA" value={formatCurrency(pia * 12)} />
          </div>

          <Card title="How it's calculated">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Tier</th>
                    <th className="num">AIME in tier</th>
                    <th className="num">Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  {tiers.map((t) => (
                    <tr key={t.label} className={t.amount ? "" : "is-dim"}>
                      <td>{t.label}</td>
                      <td className="num">{formatCurrency(t.amount)}</td>
                      <td className="num">{formatCurrency(t.benefit, 2)}</td>
                    </tr>
                  ))}
                  <tr className="is-active">
                    <td>PIA (rounded down to the dime)</td>
                    <td />
                    <td className="num">{formatCurrency(pia, 2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ol className="list small muted" style={{ marginTop: 16 }}>
              <li>Index each year's earnings to wage growth and keep the highest 35 years.</li>
              <li>Add them and divide by 420 (months in 35 years) → AIME, rounded down to the dollar.</li>
              <li>Apply 90% / 32% / 15% to the AIME across the two bend points and sum → PIA.</li>
            </ol>
            <p className="small muted" style={{ margin: 0 }}>
              Source:{" "}
              <a href="https://www.ssa.gov/oact/cola/piaformula.html" target="_blank" rel="noreferrer">
                Social Security Administration — PIA formula
              </a>
              . Use the result in the <a href="#/SSClaimCalculator">claim calculator</a>.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default SSAmountCalculator;
