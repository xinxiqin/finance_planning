import { PageHeader, Card, Callout } from "./ui.jsx";
import { useTaxBrackets } from "./taxData.js";
import TaxCalculatorDetail from "./TaxCalculatorDetail.jsx";

function TaxCalculator() {
  const { data, error } = useTaxBrackets();

  return (
    <div>
      <PageHeader eyebrow="Tax" title="Federal income tax brackets">
        See how your income fills each bracket, and your effective vs. marginal rate.
      </PageHeader>

      {error && (
        <Callout tone="warn" icon="⚠️">
          Could not load tax_bracket.csv: {error}
        </Callout>
      )}
      {!data && !error && <Card><p className="muted" style={{ margin: 0 }}>Loading brackets…</p></Card>}
      {data && <TaxCalculatorDetail brackets={data} />}
    </div>
  );
}

export default TaxCalculator;
