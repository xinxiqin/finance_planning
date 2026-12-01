import React, { useState } from "react";
import { Card, Field, MoneyInput, Stat, Callout, formatCurrency, formatPercent } from "./ui.jsx";
import { FILING_STATUSES, STANDARD_DEDUCTION, computeTax } from "./taxData.js";
import TaxBracketTable from "./TaxBracketTable.jsx";

function TaxCalculatorDetail({ brackets }) {
  const years = Object.keys(brackets).sort().reverse();
  const [year, setYear] = useState(years[0]);
  const [status, setStatus] = useState("mj");
  const [income, setIncome] = useState("120000");
  const [applyDeduction, setApplyDeduction] = useState(true);

  const tiers = brackets[year]?.[status] || [];
  const gross = Math.max(0, Number(income) || 0);
  const deduction = applyDeduction ? STANDARD_DEDUCTION[year]?.[status] ?? 0 : 0;
  const taxable = Math.max(0, gross - deduction);
  const { total, breakdown, marginal } = computeTax(taxable, tiers);
  const effective = gross > 0 ? total / gross : 0;

  return (
    <div className="layout-sidebar">
      <Card title="Your situation">
        <div className="form">
          <Field label="Tax year">
            <div className="segmented">
              {years.map((y) => (
                <button key={y} className={y === year ? "is-selected" : ""} onClick={() => setYear(y)}>
                  {y}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Filing status">
            <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
              {Object.entries(FILING_STATUSES).map(([code, label]) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </Field>

          <Field label={applyDeduction ? "Income (before deduction)" : "Taxable income"}>
            <MoneyInput value={income} onChange={setIncome} step="1000" placeholder="e.g. 85000" />
          </Field>

          <label className="small" style={{ display: "flex", gap: 8, alignItems: "center", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={applyDeduction}
              onChange={(e) => setApplyDeduction(e.target.checked)}
              style={{ accentColor: "var(--brand)" }}
            />
            Subtract the standard deduction
            {STANDARD_DEDUCTION[year] && <span className="muted">({formatCurrency(STANDARD_DEDUCTION[year][status])})</span>}
          </label>
        </div>
      </Card>

      <div className="stack">
        <div className="stats">
          <Stat label="Federal tax" value={formatCurrency(total)} highlight />
          <Stat label="Effective rate" value={formatPercent(effective)} />
          <Stat label="Marginal rate" value={formatPercent(marginal, 0)} />
          <Stat label="Taxable income" value={formatCurrency(taxable)} />
        </div>

        <Card title="Bracket breakdown" aside={<span className="badge">{FILING_STATUSES[status]} · {year}</span>}>
          <TaxBracketTable rows={breakdown} marginal={marginal} />
        </Card>

        <Callout tone="warn" icon="⚠️">
          Ordinary-income brackets only. Capital gains, credits, AMT and state tax are not included.
        </Callout>
      </div>
    </div>
  );
}

export default TaxCalculatorDetail;
