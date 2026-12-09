import React from "react";
import { ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { aboutHeroContent, heroPrinciples } from "../../data/aboutData";

/**
 * Section 1: MadeByShape-inspired hero with dot label, oversized indented
 * display title, asymmetric principles/lead split, and wide studio banner.
 */
export default function AboutHero() {
  return (
    <section className="ab-hero" id="about-top">
      <div className="ab-shell">
        <div className="ab-label">
          <span className="ab-dot" aria-hidden="true" />
          {aboutHeroContent.label}
        </div>

        <h1 className="ab-hero-title">
          {aboutHeroContent.titleLines.map((line) => (
            <span className="ab-hero-line" key={line}>
              {line}
            </span>
          ))}
        </h1>

        <div className="ab-hero-split">
          <div className="ab-hero-principles" aria-label="Core principles">
            {heroPrinciples.map((item) => (
              <div className="ab-principle-item" key={item.number}>
                <span className="ab-principle-num">{item.number}</span>
                <span aria-hidden="true">/</span>
                <span className="ab-principle-label">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="ab-hero-lead-col">
            <p className="ab-hero-lead">{aboutHeroContent.lead}</p>
            <p className="ab-hero-body">{aboutHeroContent.body}</p>
            <a className="ab-pill-btn" href={aboutHeroContent.ctaHref}>
              {aboutHeroContent.ctaLabel}
              <span className="ab-pill-icon" aria-hidden="true">
                <ArrowDownRight size={15} />
              </span>
            </a>
          </div>
        </div>

        <motion.div
          className="ab-showcase-frame"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          {aboutHeroContent.studioBannerUrl && (
            <img
              src={aboutHeroContent.studioBannerUrl}
              alt="Firevy digital studio workspace"
              className="ab-showcase-img"
            />
          )}
          <div className="ab-showcase-grid" aria-hidden="true" />
          <div className="ab-showcase-glow" aria-hidden="true" />

          <div className="ab-showcase-top">
            <span className="ab-showcase-tag">
              <i aria-hidden="true" />
              {aboutHeroContent.bannerEyebrow}
            </span>
            <div className="ab-showcase-pills">
              {aboutHeroContent.bannerTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="ab-showcase-bottom">
            <h2 className="ab-showcase-statement">
              {aboutHeroContent.bannerStatement}
            </h2>
            <div className="ab-showcase-stamp" aria-hidden="true">
              <span>Built around</span>
              <b>
                Your
                <br />
                vision
              </b>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
