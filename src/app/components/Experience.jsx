"use client";

import { useState, useCallback, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { portfolioData } from "../../../lib/portfolioData";
import "./Experience.css";

const ExperienceItemCard = ({ exp, index, total, isOpen, onToggle }) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    setIsHovered(true);
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const indexLabel = String(index + 1).padStart(2, "0");
  const totalLabel = String(total).padStart(2, "0");
  const panelId = `experience-details-${exp.id ?? index}`;
  const headerId = `experience-trigger-${exp.id ?? index}`;

  return (
    <motion.li
      className="exp-perspective-slot"
      initial={
        shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.article
        ref={cardRef}
        className={`exp-item-card ${isOpen ? "exp-item-card-open" : ""}`}
        style={
          shouldReduceMotion || !isHovered
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Subtle 3D top depth sheen */}
        <div className="exp-3d-sheen" aria-hidden="true" />

        <button
          id={headerId}
          type="button"
          className="exp-trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(exp.id)}
        >
          <div className="exp-trigger-main">
            <div className="exp-index-col" aria-hidden="true">
              <span className="exp-index-num">{indexLabel}</span>
              <span className="exp-index-total">/ {totalLabel}</span>
            </div>

            <div className="exp-summary-col">
              <div className="exp-meta-line">
                <span>{exp.type}</span>
                <span aria-hidden="true">·</span>
                <span>{exp.duration}</span>
                {exp.location && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{exp.location}</span>
                  </>
                )}
              </div>

              <h3 className="exp-role-title">{exp.position}</h3>
              <p className="exp-company-name">
                <span className="exp-company-at" aria-hidden="true">
                  @
                </span>
                {exp.company}
              </p>
            </div>
          </div>

          {/* Clear "View details" / "Hide details" indicator */}
          <span
            className={`exp-indicator ${
              isOpen ? "exp-indicator-open" : ""
            }`}
          >
            <span className="exp-indicator-label">
              {isOpen ? "Hide details" : "View details"}
            </span>
            <motion.span
              className="exp-indicator-icon"
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotateX: isOpen ? 180 : 0 }
              }
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <i className="fas fa-chevron-down" />
            </motion.span>
          </span>
        </button>

        {/* Expandable 3D Fold-Unfold Details Panel (kept in DOM for SEO) */}
        <motion.div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          aria-hidden={!isOpen}
          className="exp-details-collapse"
          initial={false}
          animate={
            isOpen
              ? {
                  height: "auto",
                  opacity: 1,
                  rotateX: 0,
                }
              : {
                  height: 0,
                  opacity: 0,
                  rotateX: shouldReduceMotion ? 0 : -12,
                }
          }
          transition={{
            height: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.24, ease: "easeOut" },
            rotateX: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
          }}
          style={{
            overflow: "hidden",
            transformOrigin: "top center",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="exp-details-inner">
            <p className="exp-description">{exp.description}</p>

            {Array.isArray(exp.responsibilities) &&
              exp.responsibilities.length > 0 && (
                <div className="exp-responsibilities-wrap">
                  <span className="exp-responsibilities-heading">
                    Key Responsibilities &amp; Deliverables
                  </span>

                  <ul className="exp-responsibilities-list">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i}>
                        <span className="exp-bullet" aria-hidden="true">
                          →
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        </motion.div>
      </motion.article>
    </motion.li>
  );
};

const Experience = () => {
  const { experience = [] } = portfolioData;
  const [openIds, setOpenIds] = useState(() =>
    experience.length > 0 ? [experience[0].id] : [],
  );

  const toggleItem = useCallback((id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const allExpanded =
    experience.length > 0 && openIds.length === experience.length;

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(experience.map((exp) => exp.id));
    }
  };

  if (experience.length === 0) return null;

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="experience-header-row">
          <div className="experience-header">
            <div className="experience-eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="eyebrow-text">Career Path</span>
            </div>

            <h2 className="experience-title">Work Experience</h2>

            <p className="experience-subtitle">
              Every engineering role, startup leadership milestone, and
              full-stack delivery — select any role below to inspect
              responsibilities and impact.
            </p>
          </div>

          <div className="experience-toolbar">
            <span className="experience-count-hint">
              {experience.length} Roles · Click any section to view details
            </span>

            <button
              type="button"
              className="experience-toggle-all"
              onClick={toggleAll}
            >
              {allExpanded ? "Collapse all" : "Expand all"}
            </button>
          </div>
        </div>

        <ol className="experience-list">
          {experience.map((exp, index) => (
            <ExperienceItemCard
              key={exp.id ?? index}
              exp={exp}
              index={index}
              total={experience.length}
              isOpen={openIds.includes(exp.id)}
              onToggle={toggleItem}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
