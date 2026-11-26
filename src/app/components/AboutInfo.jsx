"use client";

import { portfolioData } from "../../../lib/portfolioData";
import "./AboutInfo.css";

const AboutInfo = () => {
  const { stats } = portfolioData;

  return (
    <section className="about-info-section" id="about-info">
      <div className="container">
        <div className="about-info-stats">
          {stats.map((stat, index) => (
            <div className="about-info-stat" key={index}>
              <span className="stat-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="about-info-regional">
          <div className="about-info-regional-meta">
            <span>Badwan Bala, Tehsil Adenzai</span>
            <span aria-hidden="true">·</span>
            <span>District Dir Lower, KPK</span>
            <span aria-hidden="true">·</span>
            <span>Founder &amp; CEO, Problos</span>
          </div>
          <p className="about-info-regional-copy">
            Software engineer and tech entrepreneur based in Badwan Bala,
            Tehsil Adenzai, District Dir Lower — a 3× 1st-position Computer
            Science scholar at the University of Malakand and pkSIG 2026 Fellow
            building scalable web platforms, desktop SaaS, and AI automation
            systems for clients worldwide.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutInfo;
