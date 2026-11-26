"use client";

import { useCallback, useMemo, useState } from "react";
import { portfolioData } from "../../../lib/portfolioData";
import {
  getProjectTechnologies,
  filterProjectsByTechnology,
} from "../../../lib/portfolioHelpers";
import "./Projects.css";

const Projects = () => {
  const { projects = [] } = portfolioData;
  const [filter, setFilter] = useState("All");
  const [openIds, setOpenIds] = useState([]);

  const technologies = useMemo(
    () =>
      getProjectTechnologies(projects).filter(
        ({ name, count }) => name === "All" || count >= 2,
      ),
    [projects],
  );

  const filteredProjects = useMemo(
    () => filterProjectsByTechnology(projects, filter),
    [projects, filter],
  );

  const toggleProject = useCallback((id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const allExpanded =
    filteredProjects.length > 0 &&
    filteredProjects.every((project) => openIds.includes(project.id));

  const toggleAllVisible = () => {
    const visibleIds = filteredProjects.map((project) => project.id);
    if (allExpanded) {
      setOpenIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setOpenIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  if (!projects.length) return null;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Header */}
        <div className="projects-header-row">
          <div className="projects-header">
            <div className="projects-eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="eyebrow-text">Selected Works</span>
            </div>

            <h2 className="projects-title">Featured Projects</h2>

            <p className="projects-subtitle">
              Production web applications, SaaS platforms, Electron desktop
              software, and AI automation systems — click any project to view
              full details.
            </p>
          </div>

          <div className="projects-toolbar">
            <div className="projects-count" aria-live="polite">
              Showing{" "}
              <strong className="tabular-nums">
                {filteredProjects.length}
              </strong>{" "}
              of <strong className="tabular-nums">{projects.length}</strong>{" "}
              projects
            </div>

            <button
              type="button"
              className="projects-toggle-all"
              onClick={toggleAllVisible}
            >
              {allExpanded ? "Collapse all" : "Expand all"}
            </button>
          </div>
        </div>

        {/* Technology Filters */}
        <div
          className="projects-filters"
          role="tablist"
          aria-label="Filter projects by technology"
        >
          {technologies.map(({ name, count }) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={filter === name}
              className={`projects-filter ${
                filter === name ? "projects-filter-active" : ""
              }`}
              onClick={() => setFilter(name)}
            >
              <span>{name}</span>
              <span className="projects-filter-count tabular-nums">
                ({count})
              </span>
            </button>
          ))}
        </div>

        {/* Clean, Easy-to-Read Grid with View-Details Dropdown */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const indexLabel = String(index + 1).padStart(2, "0");
            const isOpen = openIds.includes(project.id);
            const triggerId = `project-trigger-${project.id ?? index}`;
            const panelId = `project-details-${project.id ?? index}`;

            return (
              <article
                key={project.id ?? index}
                className={`project-card ${
                  isOpen ? "project-card-open" : ""
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  className="project-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleProject(project.id)}
                >
                  <div className="project-card-meta">
                    <span className="project-card-index tabular-nums">
                      {indexLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {project.startDate} – {project.endDate}
                    </span>
                  </div>

                  <h3 className="project-card-title">{project.title}</h3>

                  <div className="project-card-stack">
                    {project.technologies.join(" · ")}
                  </div>

                  <span
                    className={`project-indicator ${
                      isOpen ? "project-indicator-open" : ""
                    }`}
                  >
                    <span>{isOpen ? "Hide details" : "View details"}</span>
                    <i
                      className={`fas fa-chevron-down project-indicator-chevron ${
                        isOpen ? "project-indicator-chevron-open" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {/* Collapsible Details Dropdown (mounted in DOM for SEO) */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`project-dropdown ${
                    isOpen ? "project-dropdown-open" : ""
                  }`}
                >
                  <div className="project-dropdown-inner">
                    <p className="project-card-desc">{project.description}</p>

                    {Array.isArray(project.highlights) &&
                      project.highlights.length > 0 && (
                        <ul className="project-card-highlights">
                          {project.highlights.map((item, i) => (
                            <li key={i}>
                              <span className="project-bullet" aria-hidden="true">
                                +
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                  </div>
                </div>

                {/* Direct Action Links */}
                <div className="project-card-footer">
                  <div className="project-card-actions">
                    {project.githubLink &&
                      (project.githubLink === "private" ? (
                        <span className="project-private-note">
                          <i className="fas fa-lock" aria-hidden="true" />
                          <span>Private Repo</span>
                        </span>
                      ) : (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-btn"
                          aria-label={`View ${project.title} source code on GitHub`}
                        >
                          <i className="fab fa-github" aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      ))}

                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn project-link-btn-primary"
                        aria-label={`Open live demo for ${project.title}`}
                      >
                        <span>Live Demo</span>
                        <i
                          className="fas fa-arrow-up-right-from-square"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
