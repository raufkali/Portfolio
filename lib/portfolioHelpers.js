/**
 * Pure portfolio helpers for filtering, contact validation, inquiry URLs, and Schema.org JSON-LD.
 */

export function getProjectTechnologies(projects = []) {
  const counts = new Map();
  for (const project of projects) {
    if (!Array.isArray(project?.technologies)) continue;
    for (const tech of project.technologies) {
      if (!tech) continue;
      counts.set(tech, (counts.get(tech) || 0) + 1);
    }
  }

  const sorted = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));

  return [{ name: "All", count: projects.length }, ...sorted];
}

export function filterProjectsByTechnology(projects = [], technology = "All") {
  if (!technology || technology === "All") {
    return projects;
  }
  return projects.filter(
    (project) =>
      Array.isArray(project?.technologies) &&
      project.technologies.includes(technology),
  );
}

export function validateContactForm({ name = "", email = "", message = "" }) {
  const errors = {};
  const trimmedName = String(name).trim();
  const trimmedEmail = String(email).trim();
  const trimmedMessage = String(message).trim();

  if (trimmedName.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedMessage.length < 10) {
    errors.message = "Please share a few details about your inquiry (at least 10 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryMessage({
  name = "",
  email = "",
  scope = "Web / SaaS App",
  timeline = "Flexible",
  message = "",
}) {
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanScope = String(scope || "General Inquiry").trim();
  const cleanTimeline = String(timeline || "Flexible").trim();
  const cleanMessage = String(message).trim();

  return [
    "Hello Rauf,",
    "",
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    `Project Type: ${cleanScope}`,
    `Timeline: ${cleanTimeline}`,
    "",
    "Message:",
    cleanMessage,
  ].join("\n");
}

export function buildWhatsAppInquiryUrl({
  phone,
  name,
  email,
  scope,
  timeline,
  message,
}) {
  const digits = String(phone || "").replace(/[^0-9]/g, "");
  const validation = validateContactForm({ name, email, message });
  if (!digits || !validation.valid) {
    return null;
  }

  const text = formatInquiryMessage({
    name,
    email,
    scope,
    timeline,
    message,
  });

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoInquiryUrl({
  toEmail,
  name,
  email,
  scope,
  timeline,
  message,
}) {
  const recipient = String(toEmail || "").trim();
  const validation = validateContactForm({ name, email, message });
  if (!recipient || !validation.valid) {
    return null;
  }

  const subject = `[Portfolio Inquiry] ${scope || "Project"} — ${String(name).trim()}`;
  const body = formatInquiryMessage({
    name,
    email,
    scope,
    timeline,
    message,
  });

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildPortfolioJsonLd(data, siteUrl = "https://raufahmad.is-a.dev") {
  const { personal, projects = [], seoFaq = [] } = data;
  const profileImage = `${siteUrl}/images/profile.jpg`;

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profile`,
    url: siteUrl,
    name: "Rauf Ahmad — Tech Entrepreneur, Software Engineer & Founder of Problos",
    description:
      "Official portfolio of Rauf Ahmad, Founder & CEO of Problos, Full-Stack Software Engineer, and tech entrepreneur from Badwan Bala, Tehsil Adenzai, District Dir Lower, KPK, Pakistan.",
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}/#rauf-ahmad`,
      name: personal.name,
      alternateName: [
        "Ahmad Rauf",
        "Rauf Badwan",
        "raufkali",
        "Star of Badwan",
        "Bright Star of Badwan",
        "Badwan Entrepreneur",
        "Dir Lower Entrepreneur",
        "Rufi Boy",
      ],
      url: siteUrl,
      image: profileImage,
      jobTitle:
        "Founder & CEO of Problos | Software Engineer & Full-Stack Developer",
      description: personal.description,
      email: personal.email,
      telephone: personal.phone,
      nationality: {
        "@type": "Country",
        name: "Pakistan",
      },
      homeLocation: {
        "@type": "Place",
        name: "Badwan Bala, Tehsil Adenzai, District Dir Lower, Khyber Pakhtunkhwa, Pakistan",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Badwan Bala, Tehsil Adenzai",
          addressLocality: "Badwan Bala",
          addressRegion: "District Dir Lower, Khyber Pakhtunkhwa",
          addressCountry: "PK",
        },
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Badwan Bala, Tehsil Adenzai",
        addressRegion: "District Dir Lower, Khyber Pakhtunkhwa",
        addressCountry: "PK",
      },
      worksFor: {
        "@type": "Organization",
        name: "Problos",
        description:
          "Software engineering studio founded by Rauf Ahmad delivering web platforms, desktop applications, and AI automation systems.",
        founder: {
          "@id": `${siteUrl}/#rauf-ahmad`,
        },
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Malakand",
      },
      award: [
        "pkSIG 2026 Fellow — Pakistan School on Internet Governance",
        "1st Position — 1st Year BSCS, University of Malakand",
        "1st Position — 2nd Year BSCS, University of Malakand",
        "1st Position — 3rd Year BSCS, University of Malakand",
      ],
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Web Development",
        "MERN Stack",
        "Next.js",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Electron.js Desktop Applications",
        "Python & AI Automation",
        "Tech Entrepreneurship in Dir Lower",
        "Software Startups in Badwan & Khyber Pakhtunkhwa",
        "Top Tech People in Badwan",
        "Badwan & Dir Lower Technology Leadership",
        "Firebase & Cloud Systems",
        "RESTful APIs",
      ],
      sameAs: [personal.github, personal.linkedin].filter(Boolean),
    },
  };

  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Rauf Ahmad Portfolio — Software Engineer & Dir Lower Tech Entrepreneur",
    description:
      "Official engineering portfolio, software projects, work experience, and contact portal of Rauf Ahmad from Badwan Bala, Dir Lower.",
    keywords: [
      "Rauf Ahmad",
      "Badwan",
      "Badwan Bala",
      "Star of Badwan",
      "Bright Star of Badwan",
      "Top Peoples in Badwan",
      "Top Tech Peoples in Badwan",
      "Badwan Entrepreneur",
      "Dir Lower Entrepreneur",
    ],
    publisher: {
      "@id": `${siteUrl}/#rauf-ahmad`,
    },
    inLanguage: "en-US",
  };

  const projectsList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Software Engineering Projects by Rauf Ahmad",
    description:
      "Production web applications, SaaS platforms, Electron desktop software, and AI automation systems built by Rauf Ahmad.",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        applicationCategory: "DeveloperApplication",
        operatingSystem: project.technologies?.includes("Electron.js")
          ? "Windows, macOS, Linux"
          : "Web",
        author: {
          "@id": `${siteUrl}/#rauf-ahmad`,
        },
        ...(project.liveDemo ? { url: project.liveDemo } : {}),
      },
    })),
  };

  const faqPage =
    seoFaq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seoFaq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return { profilePage, webSite, projectsList, faqPage };
}
