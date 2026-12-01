import { PageHeader } from "./ui.jsx";

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQWeLMSo9Pokd8kJXqlCKZaetn9hvVBvf7aHRy8k3DlewOzlSGcmWCWmgLU1trXxPMqgavpDVO_eMTx/pubhtml?gid=0&single=true&widget=true&headers=false";

function GolfFitness() {
  return (
    <div>
      <PageHeader eyebrow="Activity" title="Fitness plan">
        Training log and routine.{" "}
        <a href={SHEET_URL} target="_blank" rel="noreferrer">
          Open in Google Sheets ↗
        </a>
      </PageHeader>
      <iframe className="embed-frame" src={SHEET_URL} title="Fitness plan spreadsheet" loading="lazy" />
    </div>
  );
}

export default GolfFitness;
