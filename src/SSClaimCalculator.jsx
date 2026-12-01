import React, { useMemo, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { PageHeader, Card, Field, MoneyInput, Stat, formatCurrency, formatCompact } from "./ui.jsx";

const FRA = 67; // full retirement age for anyone born 1960 or later
const CLAIM_AGES = [62, 63, 64, 65, 66, 67, 68, 69, 70];
const CHART_AGES = [62, 67, 70];
const COLORS = { 62: "#e0793a", 67: "#0f4c81", 70: "#14a38b" };

// SSA adjustment to PIA for claiming at `age` (whole years).
//  - Early: 5/9 of 1% per month for the first 36 months, 5/12 of 1% beyond that.
//  - Delayed: 2/3 of 1% per month (8%/year) up to age 70.
export function claimFactor(age) {
  const months = (age - FRA) * 12;
  if (months < 0) {
    const early = -months;
    return 1 - Math.min(early, 36) * (5 / 900) - Math.max(0, early - 36) * (5 / 1200);
  }
  return 1 + months * (2 / 300);
}

function SSClaimCalculator() {
  const [pia, setPIA] = useState("2000");
  const [deathAge, setDeathAge] = useState(85);

  const piaNum = Number(pia) || 0;

  const rows = useMemo(
    () =>
      CLAIM_AGES.map((age) => {
        const monthly = piaNum * claimFactor(age);
        const years = Math.max(0, deathAge - age);
        return { age, factor: claimFactor(age), monthly, annual: monthly * 12, lifetime: monthly * 12 * years };
      }),
    [piaNum, deathAge]
  );

  const best = rows.reduce((a, b) => (b.lifetime > a.lifetime ? b : a), rows[0]);

  // Cumulative benefits by age for the three headline claim ages.
  const cumulative = useMemo(() => {
    const data = [];
    for (let age = 62; age <= 95; age++) {
      const point = { age };
      CHART_AGES.forEach((claim) => {
        point[claim] = Math.max(0, age - claim) * piaNum * claimFactor(claim) * 12;
      });
      data.push(point);
    }
    return data;
  }, [piaNum]);

  // Age at which claiming at `later` overtakes claiming at `earlier`.
  const breakeven = (earlier, later) => {
    const a = claimFactor(earlier);
    const b = claimFactor(later);
    return (later * b - earlier * a) / (b - a);
  };

  return (
    <div>
      <PageHeader eyebrow="Retirement · Calculator" title="Social Security claim calculator">
        See how your claiming age changes the monthly check and the total you collect over your
        lifetime.
      </PageHeader>

      <div className="layout-sidebar">
        <Card title="Assumptions">
          <div className="form">
            <Field label="Monthly PIA (benefit at age 67)" hint="Find it on your SSA statement or the PIA calculator.">
              <MoneyInput value={pia} onChange={setPIA} step="50" />
            </Field>
            <Field label={`Life expectancy: age ${deathAge}`}>
              <input
                className="range"
                type="range"
                min="63"
                max="100"
                value={deathAge}
                onChange={(e) => setDeathAge(Number(e.target.value))}
              />
            </Field>
            <div className="small muted">
              Break-even vs. 62: claim at 67 wins after age <strong>{breakeven(62, 67).toFixed(1)}</strong>, claim
              at 70 after <strong>{breakeven(62, 70).toFixed(1)}</strong>.
            </div>
          </div>
        </Card>

        <div className="stack">
          <div className="stats">
            <Stat label="Best claim age" value={`Age ${best.age}`} highlight />
            <Stat label="Lifetime at best" value={formatCompact(best.lifetime)} />
            <Stat label="Monthly at 62" value={formatCurrency(rows[0].monthly)} />
            <Stat label="Monthly at 70" value={formatCurrency(rows[rows.length - 1].monthly)} />
          </div>

          <Card title="Cumulative benefits collected">
            <ResponsiveContainer width="100%" height={340}>
              <LineChart data={cumulative} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
                <CartesianGrid stroke="#eef1f6" vertical={false} />
                <XAxis dataKey="age" tickLine={false} axisLine={{ stroke: "#e3e8f0" }} tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={formatCompact} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} width={70} />
                <Tooltip
                  formatter={(v, name) => [formatCurrency(v), `Claim at ${name}`]}
                  labelFormatter={(l) => `Age ${l}`}
                  contentStyle={{ borderRadius: 8, border: "1px solid #e3e8f0" }}
                />
                <Legend formatter={(v) => `Claim at ${v}`} />
                <ReferenceLine x={deathAge} stroke="#8a94a6" strokeDasharray="4 4" label={{ value: "Life expectancy", position: "insideTopLeft", fontSize: 11, fill: "#5b6678" }} />
                {CHART_AGES.map((age) => (
                  <Line key={age} type="linear" dataKey={String(age)} name={String(age)} stroke={COLORS[age]} strokeWidth={2.5} dot={false} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card title="By claiming age">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Claim age</th>
                    <th className="num">% of PIA</th>
                    <th className="num">Monthly</th>
                    <th className="num">Annual</th>
                    <th className="num">Lifetime to {deathAge}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.age} className={r.age === best.age ? "is-active" : ""}>
                      <td>
                        {r.age}
                        {r.age === FRA && <span className="badge" style={{ marginLeft: 8 }}>FRA</span>}
                      </td>
                      <td className="num">{(r.factor * 100).toFixed(1)}%</td>
                      <td className="num">{formatCurrency(r.monthly)}</td>
                      <td className="num">{formatCurrency(r.annual)}</td>
                      <td className="num">{formatCurrency(r.lifetime)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ margin: "12px 0 0" }}>
              Today's dollars; ignores COLAs, taxes, investment returns and spousal/survivor benefits.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default SSClaimCalculator;
