import { PageHeader, Card } from "./ui.jsx";

const phases = [
  {
    ages: "59½ – 65",
    title: "Phase I · Bridge to Medicare",
    sections: [
      {
        heading: "ACA health plan (monthly premium by income)",
        items: ["$0 – $40k income: $80 – $150 / month", "$40k – $80k income: $600 – $800 / month", "$80k – $160k income: $1,600 – $2,200 / month"],
      },
      { heading: "Trade-off", items: ["Roth conversions raise income…", "…which raises ACA health insurance cost"] },
      { heading: "Strategy", items: ["Maximize the standard deduction", "Fill up the 12% bracket"] },
    ],
  },
  {
    ages: "65 – 75",
    title: "Phase II · Medicare & Social Security",
    sections: [
      {
        heading: "Focus",
        items: ["Enroll in Medicare", "Social Security claiming age", "Reassess investment strategy", "Reassess withdrawal strategy", "Stay socially connected"],
      },
    ],
  },
  {
    ages: "75+",
    title: "Phase III · Distribution & legacy",
    sections: [
      {
        heading: "Focus",
        items: ["Long-term care (LTC) plan", "Manage RMDs with earlier Roth conversions + QCDs", "Gifting", "Estate plan"],
      },
    ],
  },
];

function RetireAt59AndHalf() {
  return (
    <div>
      <PageHeader eyebrow="Retirement · Strategy" title="Retiring at 59½">
        A three-phase plan from early retirement through Medicare, Social Security and legacy
        planning.
      </PageHeader>

      <div className="grid grid-2" style={{ marginBottom: 28 }}>
        <Card title="Retire at 55">
          <ul className="list">
            <li>"Rule of 55": penalty-free withdrawals from the 401(k) of the employer you leave in or after the year you turn 55.</li>
            <li>IRA withdrawals before 59½ are generally still subject to the 10% penalty.</li>
          </ul>
        </Card>
        <Card title="Retire at 59½">
          <ul className="list">
            <li>Penalty-free access to IRAs and 401(k)s.</li>
            <li>5½ years of low-income "gap" years before Medicare — ideal for Roth conversions.</li>
          </ul>
        </Card>
      </div>

      <div className="timeline">
        {phases.map((phase) => (
          <div className="timeline__item" key={phase.title}>
            <span className="timeline__dot" aria-hidden />
            <Card title={phase.title} aside={<span className="badge">Age {phase.ages}</span>}>
              <div className="grid grid-3">
                {phase.sections.map((s) => (
                  <div key={s.heading}>
                    <h3 className="small muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {s.heading}
                    </h3>
                    <ul className="check-list">
                      {s.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RetireAt59AndHalf;
