import "./App.css";
import React, { useEffect, useRef, useState } from "react";
import menuData, { groupItems, PLACEHOLDER } from "./menuData.jsx";
import Content from "./Content.jsx";

const HOME = menuData.Home;

// The current page lives in the URL hash (e.g. #/TaxCalculator) so pages
// are bookmarkable and the browser back button works.
const readHash = () => decodeURIComponent(window.location.hash.replace(/^#\/?/, "")) || HOME;

export const navigate = (page) => {
  window.location.hash = `/${page}`;
};

function useHashPage() {
  const [page, setPage] = useState(readHash);
  useEffect(() => {
    const onChange = () => {
      setPage(readHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return page;
}

const sectionOf = (page) =>
  Object.entries(menuData).find(([, items]) =>
    typeof items === "string" ? items === page : Object.values(items).includes(page)
  )?.[0];

function Chevron() {
  return (
    <svg className="chevron" viewBox="0 0 10 10" aria-hidden>
      <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function App() {
  const page = useHashPage();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const activeSection = page === PLACEHOLDER ? null : sectionOf(page);

  // Close any open menu whenever the page changes (incl. back/forward).
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [page]);

  // Close menus on outside click / Escape.
  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onKey = (e) => e.key === "Escape" && setOpenMenu(null);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const go = (target) => {
    navigate(target);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const isDesktop = () => window.matchMedia("(min-width: 861px)").matches;

  return (
    <div className="app">
      <nav className="top-nav" ref={navRef} aria-label="Main">
        <div className="top-nav__inner">
          <button className="brand" onClick={() => go(HOME)}>
            <span className="brand__logo" aria-hidden>$</span>
            Life Planner
          </button>

          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

          <ul className={`nav-links ${mobileOpen ? "is-open" : ""}`}>
            {Object.entries(menuData).map(([section, items]) => {
              if (typeof items === "string") {
                return (
                  <li key={section} className={`nav-item ${activeSection === section ? "is-active" : ""}`}>
                    <button className="nav-btn" onClick={() => go(items)}>
                      {section}
                    </button>
                  </li>
                );
              }

              const isOpen = openMenu === section;
              return (
                <li
                  key={section}
                  className={`nav-item ${isOpen ? "is-open" : ""} ${activeSection === section ? "is-active" : ""}`}
                  onMouseEnter={() => isDesktop() && setOpenMenu(section)}
                  onMouseLeave={() => isDesktop() && setOpenMenu(null)}
                >
                  <button
                    className="nav-btn"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() => setOpenMenu(isOpen ? null : section)}
                  >
                    {section}
                    <Chevron />
                  </button>
                  <div className="dropdown" role="menu">
                    {groupItems(items).map(({ group, items: groupItemsList }) => (
                      <div className="dropdown__group" key={group || "_"}>
                        {group && <div className="dropdown__heading">{group}</div>}
                        {groupItemsList.map(({ label, name, page: target }) => {
                          const soon = target === PLACEHOLDER;
                          return (
                            <button
                              key={label}
                              role="menuitem"
                              className={`dropdown__item ${target === page && !soon ? "is-current" : ""} ${soon ? "is-soon" : ""}`}
                              onClick={() => go(target)}
                            >
                              {name}
                              {soon && <span className="soon-tag">Soon</span>}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <main className="content">
        <div className="page" key={page}>
          <Content name={page} />
        </div>
      </main>

      <footer className="footer">
        For personal planning and education only — not tax, legal or investment advice.
      </footer>
    </div>
  );
}

export default App;
