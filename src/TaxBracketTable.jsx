import { formatCurrency, formatPercent } from "./ui.jsx";

// Shows each bracket's range and, when `taxed` is present, how much income
// falls in it and the resulting tax.
function TaxBracketTable({ rows, marginal }) {
  const withIncome = rows.some((r) => r.taxed !== undefined);
  const maxTaxed = Math.max(1, ...rows.map((r) => r.taxed || 0));

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Rate</th>
            <th>Taxable income range</th>
            {withIncome && (
              <>
                <th className="num">Income in bracket</th>
                <th style={{ width: "22%" }} aria-label="Share" />
                <th className="num">Tax</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.rate} className={withIncome ? (r.rate === marginal ? "is-active" : r.taxed ? "" : "is-dim") : ""}>
              <td>{formatPercent(r.rate, 0)}</td>
              <td className="tabular">
                {formatCurrency(r.from)} – {Number.isFinite(r.to) ? formatCurrency(r.to) : "and up"}
              </td>
              {withIncome && (
                <>
                  <td className="num">{formatCurrency(r.taxed)}</td>
                  <td>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${(r.taxed / maxTaxed) * 100}%` }} />
                    </div>
                  </td>
                  <td className="num">{formatCurrency(r.tax)}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaxBracketTable;
