import { PageHeader, Card, Callout } from "./ui.jsx";

const ages = [
  { age: 62, label: "Earliest", note: "Benefit permanently reduced ~30% (FRA 67)", tone: "" },
  { age: 67, label: "Full retirement age", note: "100% of your PIA", tone: "badge--accent" },
  { age: 70, label: "Maximum", note: "+8% per year of delay → 124% of PIA", tone: "badge--accent" },
];

function SSClaim() {
  return (
    <div>
      <PageHeader eyebrow="Retirement · Strategy" title="When to claim Social Security">
        Claiming early pays for more years but at a lower monthly amount; claiming later pays a
        higher amount for fewer years.
      </PageHeader>

      <div className="grid grid-3" style={{ marginBottom: 20 }}>
        {ages.map((a) => (
          <Card key={a.age}>
            <span className={`badge ${a.tone}`}>{a.label}</span>
            <div style={{ fontSize: "2.4rem", fontWeight: 700, margin: "8px 0 0" }}>Age {a.age}</div>
            <p className="muted" style={{ margin: 0 }}>{a.note}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-2">
        <Card title="Additional considerations">
          <ul className="check-list">
            <li>Health status and life expectancy</li>
            <li>Financial needs and other retirement savings</li>
            <li>Spousal and survivor benefits — the higher earner delaying protects the survivor</li>
          </ul>
        </Card>
        <Card title="Run the numbers">
          <p className="muted">
            Compare annual and lifetime benefits for every claiming age from 62 to 70.
          </p>
          <a className="btn btn--primary" href="#/SSClaimCalculator" style={{ textDecoration: "none" }}>
            Open the claim calculator →
          </a>
        </Card>
      </div>

      <div style={{ marginTop: 20 }}>
        <Callout>
          Not sure what your PIA is? Estimate it with the{" "}
          <a href="#/SSAmountCalculator">Social Security amount calculator</a> or check your
          statement at <a href="https://www.ssa.gov/myaccount/" target="_blank" rel="noreferrer">ssa.gov/myaccount</a>.
        </Callout>
      </div>
    </div>
  );
}

export default SSClaim;
