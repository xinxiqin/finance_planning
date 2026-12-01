// Small shared UI building blocks and formatters.

export const formatCurrency = (value, digits = 0) =>
  Number.isFinite(value)
    ? value.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      })
    : "—";

export const formatPercent = (value, digits = 1) =>
  Number.isFinite(value) ? `${(value * 100).toFixed(digits)}%` : "—";

export const formatCompact = (value) =>
  Number.isFinite(value)
    ? value.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        notation: "compact",
        maximumFractionDigits: 1,
      })
    : "—";

export function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="page-header">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {children && <p className="lede">{children}</p>}
    </header>
  );
}

export function Card({ title, aside, children, className = "" }) {
  return (
    <section className={`card ${className}`}>
      {(title || aside) && (
        <div className="card__title-row">
          {title && <h2>{title}</h2>}
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, highlight }) {
  return (
    <div className={`stat ${highlight ? "stat--highlight" : ""}`}>
      <div className="stat__label">{label}</div>
      <div className="stat__value">{value}</div>
    </div>
  );
}

export function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
      {hint && <span className="field__hint">{hint}</span>}
    </label>
  );
}

export function MoneyInput({ value, onChange, ...rest }) {
  return (
    <div className="input-group">
      <span className="input-group__prefix">$</span>
      <input
        className="input tabular"
        type="number"
        inputMode="decimal"
        min="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
    </div>
  );
}

export function Callout({ icon = "ℹ️", tone, children }) {
  return (
    <div className={`callout ${tone === "warn" ? "callout--warn" : ""}`}>
      <span aria-hidden>{icon}</span>
      <div>{children}</div>
    </div>
  );
}
