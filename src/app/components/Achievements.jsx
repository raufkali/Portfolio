"use client";

import { useCallback, useMemo, useState } from "react";
import { portfolioData } from "../../../lib/portfolioData";
import "./Achievements.css";

const Achievements = () => {
  const achievements = portfolioData.achievements || [];
  const [filter, setFilter] = useState("All");
  const [openIds, setOpenIds] = useState([]);

  const categories = useMemo(() => {
    const set = new Set(achievements.map((a) => a.category).filter(Boolean));
    return ["All", ...set];
  }, [achievements]);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? achievements
        : achievements.filter((a) => a.category === filter),
    [achievements, filter],
  );

  const toggleItem = useCallback((id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const allExpanded =
    filtered.length > 0 && filtered.every((item) => openIds.includes(item.id));

  const toggleAllVisible = () => {
    const visibleIds = filtered.map((item) => item.id);
    if (allExpanded) {
      setOpenIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setOpenIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const total = String(achievements.length).padStart(2, "0");

  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        {/* Header */}
        <div className="achievements-header-row">
          <div className="achievements-header">
            <div className="achievements-eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="eyebrow-text">Recognition</span>
            </div>

            <h2 className="achievements-title">Achievements</h2>

            <p className="achievements-subtitle">
              Awards, honors, and recognition earned through professional,
              academic, and community work — select any achievement to view
              details.
            </p>
          </div>

          {filtered.length > 0 && (
            <div className="achievements-toolbar">
              <span className="achievements-count-hint" aria-live="polite">
                <strong className="tabular-nums">{filtered.length}</strong> of{" "}
                <strong className="tabular-nums">{achievements.length}</strong>{" "}
                achievements
              </span>

              <button
                type="button"
                className="achievements-toggle-all"
                onClick={toggleAllVisible}
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>
          )}
        </div>

        {/* Category filters */}
        {categories.length > 1 && (
          <div
            className="achievements-filters"
            role="tablist"
            aria-label="Filter achievements by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`achievements-filter ${
                  filter === cat ? "achievements-filter-active" : ""
                }`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="achievements-empty">
            <span className="empty-kicker">Coming Soon</span>
            <h3 className="empty-title">Achievements will be listed here.</h3>
            <p className="empty-text">
              Add entries to <code>portfolioData.achievements</code> to populate
              this section.
            </p>
          </div>
        ) : (
          <div className="achievements-grid">
            {filtered.map((item, index) => {
              const indexLabel = String(index + 1).padStart(2, "0");
              const isOpen = openIds.includes(item.id);
              const triggerId = `achievement-trigger-${item.id ?? index}`;
              const panelId = `achievement-details-${item.id ?? index}`;

              return (
                <article
                  key={item.id ?? index}
                  className={`achievement-card ${
                    isOpen ? "achievement-card-open" : ""
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    className="achievement-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <header className="achievement-head">
                      <div className="achievement-icon" aria-hidden="true">
                        {item.icon ? (
                          <i className={item.icon} />
                        ) : (
                          <span className="achievement-index-fallback">
                            {indexLabel}
                          </span>
                        )}
                      </div>

                      <span className="achievement-index tabular-nums">
                        {indexLabel} / {total}
                      </span>
                    </header>

                    <h3 className="achievement-title">{item.title}</h3>

                    <div className="achievement-meta">
                      {item.issuer && (
                        <span className="achievement-issuer">
                          {item.issuer}
                        </span>
                      )}
                      {item.issuer && item.date && (
                        <span className="achievement-meta-sep" aria-hidden="true">
                          ·
                        </span>
                      )}
                      {item.date && (
                        <span className="achievement-date">{item.date}</span>
                      )}
                      {item.category && (
                        <>
                          <span
                            className="achievement-meta-sep"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <span className="achievement-category">
                            {item.category}
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      className={`achievement-indicator ${
                        isOpen ? "achievement-indicator-open" : ""
                      }`}
                    >
                      <span>{isOpen ? "Hide details" : "View details"}</span>
                      <i
                        className={`fas fa-chevron-down achievement-indicator-chevron ${
                          isOpen ? "achievement-indicator-chevron-open" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {item.description && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className={`achievement-dropdown ${
                        isOpen ? "achievement-dropdown-open" : ""
                      }`}
                    >
                      <div className="achievement-dropdown-inner">
                        <p className="achievement-desc">{item.description}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Achievements;
