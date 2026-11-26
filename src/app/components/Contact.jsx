"use client";

import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { portfolioData } from "../../../lib/portfolioData";
import {
  validateContactForm,
  formatInquiryMessage,
  buildWhatsAppInquiryUrl,
  buildMailtoInquiryUrl,
} from "../../../lib/portfolioHelpers";
import "./Contact.css";

const PROJECT_SCOPES = [
  "Web / SaaS App",
  "Desktop App",
  "AI & Automation",
  "Full-Time Role",
];

const TIMELINES = ["ASAP", "1–2 Months", "Flexible"];

const TiltPanel = ({ children, className = "" }) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springCfg = { stiffness: 200, damping: 24, mass: 0.65 };
  const smoothX = useSpring(mouseX, springCfg);
  const smoothY = useSpring(mouseY, springCfg);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || !ref.current) return;
    setIsHovered(true);
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="contact-tilt-stage">
      <motion.div
        ref={ref}
        className={className}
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
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 20 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const Contact = () => {
  const { personal, seoFaq = [] } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const [form, setForm] = useState({
    name: "",
    email: "",
    scope: PROJECT_SCOPES[0],
    timeline: TIMELINES[1],
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [preparedInquiry, setPreparedInquiry] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleCopy = async (key, value) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(key);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const formattedText = formatInquiryMessage(form);
    const whatsappUrl = buildWhatsAppInquiryUrl({
      phone: personal.whatsapp,
      ...form,
    });
    const mailtoUrl = buildMailtoInquiryUrl({
      toEmail: personal.email,
      ...form,
    });

    setPreparedInquiry({
      formattedText,
      whatsappUrl,
      mailtoUrl,
      name: form.name.trim(),
      scope: form.scope,
      timeline: form.timeline,
    });
  };

  const handleEditInquiry = () => {
    setPreparedInquiry(null);
  };

  const whatsappDigits = (personal.whatsapp || "+923469258704").replace(
    /[^0-9]/g,
    "",
  );

  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg-grid" aria-hidden="true" />

      <div className="container">
        {/* Header */}
        <div className="contact-top-row">
          <div className="contact-header">
            <div className="contact-eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="eyebrow-text">Get in Touch</span>
            </div>

            <h2 className="contact-title">Let&apos;s Work Together</h2>

            <p className="contact-subtitle">
              Partner with Rauf Ahmad &amp; Problos to ship production web
              platforms, cross-platform desktop software, or AI automation
              systems — built with engineering rigor from Badwan, Dir Lower for
              teams everywhere.
            </p>
          </div>

          <div className="contact-promise-strip">
            <div className="contact-promise-item">
              <span className="promise-label">Location</span>
              <span className="promise-value">
                Badwan Bala, Dir Lower · Remote Global
              </span>
            </div>
            <div className="contact-promise-item">
              <span className="promise-label">Response Time</span>
              <span className="promise-value">Within 24 Hours</span>
            </div>
            <div className="contact-promise-item">
              <span className="promise-label">Availability</span>
              <span className="promise-value">
                Full-Time, SaaS Builds &amp; Advisory
              </span>
            </div>
          </div>
        </div>

        {/* 2-Column Interactive Grid */}
        <div className="contact-grid">
          {/* LEFT: Direct Channels & Capabilities */}
          <TiltPanel className="contact-panel contact-info">
            <header className="contact-panel-head">
              <span className="panel-kicker">Direct Channels</span>
              <h3 className="panel-title">Contact Information</h3>
              <p className="panel-subtitle">
                Reach out directly via email, WhatsApp, or LinkedIn — or copy
                contact details in one click.
              </p>
            </header>

            <div className="contact-details">
              {/* Email */}
              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true">
                  <i className="fas fa-envelope" />
                </div>
                <div className="contact-row-body">
                  <span className="contact-label">Email</span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="contact-value contact-value-link"
                  >
                    {personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy("email", personal.email)}
                  aria-label={`Copy email address ${personal.email}`}
                >
                  <i
                    className={
                      copiedKey === "email" ? "fas fa-check" : "far fa-copy"
                    }
                    aria-hidden="true"
                  />
                  <span>{copiedKey === "email" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* WhatsApp */}
              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true">
                  <i className="fab fa-whatsapp" />
                </div>
                <div className="contact-row-body">
                  <span className="contact-label">WhatsApp &amp; Phone</span>
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value contact-value-link"
                  >
                    {personal.whatsapp}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy("phone", personal.whatsapp)}
                  aria-label={`Copy phone number ${personal.whatsapp}`}
                >
                  <i
                    className={
                      copiedKey === "phone" ? "fas fa-check" : "far fa-copy"
                    }
                    aria-hidden="true"
                  />
                  <span>{copiedKey === "phone" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Location */}
              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true">
                  <i className="fas fa-location-dot" />
                </div>
                <div className="contact-row-body">
                  <span className="contact-label">Base</span>
                  <span className="contact-value">{personal.location}</span>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true">
                  <i className="fab fa-linkedin-in" />
                </div>
                <div className="contact-row-body">
                  <span className="contact-label">LinkedIn</span>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value contact-value-link"
                  >
                    linkedin.com/in/rufiii
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true">
                  <i className="fab fa-github" />
                </div>
                <div className="contact-row-body">
                  <span className="contact-label">GitHub</span>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value contact-value-link"
                  >
                    github.com/raufkali
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-capabilities">
              <span className="capabilities-heading">How We Can Collaborate</span>
              <ul className="capabilities-list">
                <li>
                  <span aria-hidden="true">→</span>
                  <span>Full-Stack Web &amp; Next.js SaaS Platforms</span>
                </li>
                <li>
                  <span aria-hidden="true">→</span>
                  <span>Cross-Platform Electron Desktop Applications</span>
                </li>
                <li>
                  <span aria-hidden="true">→</span>
                  <span>AI Integrations &amp; Workflow Automation</span>
                </li>
              </ul>
            </div>

            <div className="contact-panel-actions">
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-direct"
              >
                <i className="fab fa-whatsapp" aria-hidden="true" />
                <span>Direct WhatsApp Chat</span>
              </a>

              <a
                href="/cv.pdf"
                download="cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-cv-link"
              >
                <i className="fas fa-file-pdf" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </TiltPanel>

          {/* RIGHT: Interactive Project Inquiry Composer */}
          <TiltPanel className="contact-panel contact-form-wrap">
            <header className="contact-panel-head">
              <span className="panel-kicker">Project Inquiry</span>
              <h3 className="panel-title">Start a Conversation</h3>
              <p className="panel-subtitle">
                Select your project type and timeline, enter your details, and
                dispatch immediately via WhatsApp or email.
              </p>
            </header>

            <AnimatePresence mode="wait">
              {preparedInquiry ? (
                <motion.div
                  key="inquiry-ready"
                  className="contact-ready-card"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, rotateY: -12, scale: 0.97 }
                  }
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: 12, scale: 0.97 }
                  }
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="ready-header">
                    <span className="ready-badge">
                      <i className="fas fa-check" aria-hidden="true" />
                      Inquiry Prepared
                    </span>
                    <h4 className="ready-title">
                      Ready to send, {preparedInquiry.name}
                    </h4>
                    <p className="ready-subtitle">
                      Choose your preferred channel below to deliver your{" "}
                      <strong>{preparedInquiry.scope}</strong> inquiry (
                      {preparedInquiry.timeline}).
                    </p>
                  </div>

                  <pre className="ready-preview">
                    {preparedInquiry.formattedText}
                  </pre>

                  <div className="ready-actions">
                    {preparedInquiry.whatsappUrl && (
                      <a
                        href={preparedInquiry.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-submit"
                      >
                        <i className="fab fa-whatsapp" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}

                    {preparedInquiry.mailtoUrl && (
                      <a
                        href={preparedInquiry.mailtoUrl}
                        className="ready-secondary-btn"
                      >
                        <i className="fas fa-envelope" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                    )}

                    <button
                      type="button"
                      className="ready-secondary-btn"
                      onClick={() =>
                        handleCopy("brief", preparedInquiry.formattedText)
                      }
                    >
                      <i
                        className={
                          copiedKey === "brief" ? "fas fa-check" : "far fa-copy"
                        }
                        aria-hidden="true"
                      />
                      <span>
                        {copiedKey === "brief" ? "Brief Copied" : "Copy Brief"}
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    className="ready-edit-btn"
                    onClick={handleEditInquiry}
                  >
                    ← Edit inquiry details
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="inquiry-form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  noValidate
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
                  }
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  {/* Scope Selector */}
                  <div className="contact-field">
                    <span className="contact-field-label">
                      What are we building?
                    </span>
                    <div
                      className="contact-segmented"
                      role="group"
                      aria-label="Project scope"
                    >
                      {PROJECT_SCOPES.map((scope) => (
                        <button
                          key={scope}
                          type="button"
                          aria-pressed={form.scope === scope}
                          className={`contact-seg-btn ${
                            form.scope === scope
                              ? "contact-seg-btn-active"
                              : ""
                          }`}
                          onClick={() => setForm({ ...form, scope })}
                        >
                          {scope}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline Selector */}
                  <div className="contact-field">
                    <span className="contact-field-label">
                      Target Timeline
                    </span>
                    <div
                      className="contact-segmented"
                      role="group"
                      aria-label="Project timeline"
                    >
                      {TIMELINES.map((timeline) => (
                        <button
                          key={timeline}
                          type="button"
                          aria-pressed={form.timeline === timeline}
                          className={`contact-seg-btn ${
                            form.timeline === timeline
                              ? "contact-seg-btn-active"
                              : ""
                          }`}
                          onClick={() => setForm({ ...form, timeline })}
                        >
                          {timeline}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="contact-fields-row">
                    <div className="contact-field">
                      <label
                        htmlFor="contact-name"
                        className="contact-field-label"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className={`contact-input ${
                          errors.name ? "contact-input-error" : ""
                        }`}
                        value={form.name}
                        placeholder="e.g. Tariq Khan"
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) {
                            setErrors({ ...errors, name: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        required
                      />
                      {errors.name && (
                        <span className="contact-error" role="alert">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="contact-field">
                      <label
                        htmlFor="contact-email"
                        className="contact-field-label"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className={`contact-input ${
                          errors.email ? "contact-input-error" : ""
                        }`}
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) {
                            setErrors({ ...errors, email: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        required
                      />
                      {errors.email && (
                        <span className="contact-error" role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="contact-field">
                    <label
                      htmlFor="contact-message"
                      className="contact-field-label"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      className={`contact-input contact-textarea ${
                        errors.message ? "contact-input-error" : ""
                      }`}
                      rows="4"
                      placeholder="Share your goals, key features, or engineering role details..."
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) {
                          setErrors({ ...errors, message: undefined });
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      required
                    />
                    {errors.message && (
                      <span className="contact-error" role="alert">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button type="submit" className="contact-submit">
                    <i className="fas fa-paper-plane" aria-hidden="true" />
                    <span>Prepare &amp; Send Inquiry</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </TiltPanel>
        </div>

        {/* Frequently Asked Questions (Client & SEO Authority) */}
        {seoFaq.length > 0 && (
          <div className="contact-faq-block">
            <div className="contact-faq-head">
              <span className="eyebrow-text">Frequently Asked</span>
              <h3 className="contact-faq-title">
                Background, Services &amp; Collaboration
              </h3>
            </div>

            <div className="contact-faq-list">
              {seoFaq.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const answerId = `contact-faq-answer-${idx}`;

                return (
                  <div
                    key={idx}
                    className={`contact-faq-item ${
                      isOpen ? "contact-faq-item-open" : ""
                    }`}
                  >
                    <button
                      type="button"
                      className="contact-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() =>
                        setOpenFaqIndex(isOpen ? -1 : idx)
                      }
                    >
                      <span>{item.question}</span>
                      <i
                        className={`fas fa-chevron-down contact-faq-chevron ${
                          isOpen ? "contact-faq-chevron-open" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={answerId}
                      className={`contact-faq-answer ${
                        isOpen ? "contact-faq-answer-open" : ""
                      }`}
                      aria-hidden={!isOpen}
                    >
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
