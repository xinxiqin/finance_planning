import menuData, { sectionMeta, PLACEHOLDER } from "./menuData.jsx";

function Introduction() {
  const sections = Object.entries(menuData).filter(([, items]) => typeof items !== "string");

  return (
    <div>
      <section className="hero">
        <span className="eyebrow" style={{ color: "#7ee0cf" }}>Personal planning hub</span>
        <h1>Plan your money, health and time — in one place.</h1>
        <p>
          Strategies, calculators and checklists for retirement, taxes, insurance, estate
          planning and staying active.
        </p>
        <a className="btn btn--primary" href="#/RetireAt59AndHalf">
          Start with the retirement plan →
        </a>
      </section>

      <div className="grid grid-auto">
        {sections.map(([section, items]) => {
          const meta = sectionMeta[section] || {};
          const ready = Object.entries(items).filter(([, page]) => page !== PLACEHOLDER);
          const total = Object.keys(items).length;
          // De-duplicate pages that several menu entries point to.
          const seen = new Set();
          const links = ready.filter(([, page]) => !seen.has(page) && seen.add(page));

          return (
            <article className="card section-card" key={section}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div className="section-card__icon" aria-hidden>{meta.icon || "•"}</div>
                <span className={`badge ${ready.length ? "badge--accent" : ""}`}>
                  {ready.length}/{total} ready
                </span>
              </div>
              <h3>{section}</h3>
              <p className="muted small" style={{ margin: 0 }}>{meta.blurb}</p>
              <div className="section-card__links">
                {links.length ? (
                  links.map(([label, page]) => (
                    <a key={page} className="link-chip" href={`#/${page}`} style={{ textDecoration: "none" }}>
                      {label}
                    </a>
                  ))
                ) : (
                  <span className="small muted">Coming soon</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default Introduction;
