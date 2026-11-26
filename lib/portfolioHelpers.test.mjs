import test from "node:test";
import assert from "node:assert/strict";
import {
  getProjectTechnologies,
  filterProjectsByTechnology,
  validateContactForm,
  formatInquiryMessage,
  buildWhatsAppInquiryUrl,
  buildMailtoInquiryUrl,
  buildPortfolioJsonLd,
} from "./portfolioHelpers.js";
import { portfolioData } from "./portfolioData.js";

test("getProjectTechnologies returns All first and accurate counts", () => {
  const sample = [
    { id: 1, technologies: ["Next.js", "Node.js"] },
    { id: 2, technologies: ["React.js", "Node.js"] },
  ];
  const techs = getProjectTechnologies(sample);
  assert.equal(techs[0].name, "All");
  assert.equal(techs[0].count, 2);
  assert.equal(techs[1].name, "Node.js");
  assert.equal(techs[1].count, 2);
});

test("filterProjectsByTechnology filters accurately", () => {
  const filtered = filterProjectsByTechnology(portfolioData.projects, "Electron.js");
  assert.ok(filtered.length >= 3);
  assert.ok(filtered.every((p) => p.technologies.includes("Electron.js")));
  assert.equal(
    filterProjectsByTechnology(portfolioData.projects, "All").length,
    portfolioData.projects.length,
  );
});

test("validateContactForm catches invalid inputs and accepts valid data", () => {
  const bad = validateContactForm({ name: "A", email: "bad-email", message: "Hi" });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);

  const good = validateContactForm({
    name: "Tariq Khan",
    email: "tariq@example.com",
    message: "Looking to build a custom SaaS dashboard for our clinic.",
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test("buildWhatsAppInquiryUrl and buildMailtoInquiryUrl format inquiries cleanly", () => {
  const invalidUrl = buildWhatsAppInquiryUrl({
    phone: "+923469258704",
    name: "",
    email: "bad",
    message: "",
  });
  assert.equal(invalidUrl, null);

  const waUrl = buildWhatsAppInquiryUrl({
    phone: "+92 346 9258704",
    name: "Ali Raza",
    email: "ali@example.com",
    scope: "AI & Automation",
    timeline: "ASAP",
    message: "We need an automated workflow system with Node.js and LLM integration.",
  });
  assert.ok(waUrl.startsWith("https://wa.me/923469258704?text="));
  assert.ok(waUrl.includes("AI%20%26%20Automation"));

  const mailUrl = buildMailtoInquiryUrl({
    toEmail: "ahmadraufbd@gmail.com",
    name: "Ali Raza",
    email: "ali@example.com",
    scope: "AI & Automation",
    timeline: "ASAP",
    message: "We need an automated workflow system with Node.js and LLM integration.",
  });
  assert.ok(mailUrl.startsWith("mailto:ahmadraufbd@gmail.com?subject="));

  const formatted = formatInquiryMessage({
    name: "Ali",
    email: "ali@example.com",
    scope: "Web App",
    timeline: "1-2 Months",
    message: "Hello world test message",
  });
  assert.ok(formatted.includes("Project Type: Web App"));
});

test("buildPortfolioJsonLd includes University of Malakand, Problos, and Badwan/Dir Lower entities", () => {
  const ld = buildPortfolioJsonLd(portfolioData, "https://raufahmad.is-a.dev");
  assert.equal(ld.profilePage.mainEntity.alumniOf.name, "University of Malakand");
  assert.equal(ld.profilePage.mainEntity.worksFor.name, "Problos");
  assert.ok(ld.profilePage.mainEntity.alternateName.includes("Star of Badwan"));
  assert.ok(ld.profilePage.mainEntity.alternateName.includes("Bright Star of Badwan"));
  assert.equal(ld.projectsList.numberOfItems, portfolioData.projects.length);
});
