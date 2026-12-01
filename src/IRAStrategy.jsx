import { PageHeader, Card, Callout, formatCurrency, formatPercent } from "./ui.jsx";
import { useTaxBrackets } from "./taxData.js";

function BracketSummary() {
  const { data } = useTaxBrackets();
  if (!data) return <p className="muted small">Loading brackets…</p>;

  const year = Object.keys(data).sort().pop();
  const single = data[year].s || [];
  const joint = data[year].mj || [];
  const range = (b) => (Number.isFinite(b.to) ? `${formatCurrency(b.from)} – ${formatCurrency(b.to)}` : `Over ${formatCurrency(b.from)}`);

  return (
    <>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Rate</th>
              <th>Single</th>
              <th>Married filing jointly</th>
            </tr>
          </thead>
          <tbody>
            {single.map((b, i) => (
              <tr key={b.rate} className={b.rate === 0.12 ? "is-active" : ""}>
                <td>{formatPercent(b.rate, 0)}</td>
                <td className="tabular">{range(b)}</td>
                <td className="tabular">{joint[i] ? range(joint[i]) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted" style={{ margin: "10px 0 0" }}>
        {year} taxable income. Try your own numbers in the <a href="#/TaxCalculator">tax calculator</a>.
      </p>
    </>
  );
}

function IRAStrategy() {
  return (
    <div>
      <PageHeader eyebrow="Retirement · Strategy" title="IRA / 401(k) distributions">
        Plan withdrawals and Roth conversions around the tax brackets before required minimum
        distributions begin.
      </PageHeader>

      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        <Card title="Tax brackets">
          <BracketSummary />
        </Card>

        <Card title="Understand RMDs">
          <p>
            Required Minimum Distributions must be taken from traditional IRAs and 401(k)s starting
            at <strong>age 73</strong> (75 for those born in 1960 or later).
          </p>
          <p>
            Each year's RMD = prior year-end account balance ÷ a life-expectancy factor from the
            IRS table for your age (or your beneficiary's age for inherited accounts).
          </p>
          <Callout icon="💡">
            Filling lower brackets with Roth conversions before RMDs begin shrinks future RMDs. From
            age 70½, QCDs can satisfy RMDs tax-free.
          </Callout>
        </Card>
      </div>

      <Card title="IRS Uniform Lifetime Table" className="figure-card" >
        <figure className="figure" style={{ margin: 0 }}>
          <img src={`${process.env.PUBLIC_URL || ""}/pics/uniform_lifetime_table.png`} alt="IRS Uniform Lifetime Table of distribution periods by age" style={{ maxWidth: 640 }} />
          <figcaption>Distribution period by age, used by most account owners to calculate RMDs.</figcaption>
        </figure>
      </Card>
    </div>
  );
}

export default IRAStrategy;
