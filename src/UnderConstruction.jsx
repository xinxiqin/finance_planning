function UnderConstruction() {
  return (
    <div className="card empty-state">
      <div className="empty-state__icon" aria-hidden>🚧</div>
      <h2>Coming soon</h2>
      <p className="muted">This page is still being written. Check back later.</p>
      <a className="btn btn--ghost" href="#/Introduction" style={{ textDecoration: "none" }}>
        ← Back to home
      </a>
    </div>
  );
}

export default UnderConstruction;
