import React from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { aboutCtaContent } from "../../data/aboutData";

/**
 * Section 7: MadeByShape-style closing CTA band ("Do you like what you see? /
 * Let's build what's next") with pill CTA and lime icon circle.
 */
export default function AboutCTA() {
  return (
    <section className="ab-closing" id="about-cta">
      <div className="ab-shell">
        <div className="ab-label">
          <span className="ab-dot" aria-hidden="true" />
          {aboutCtaContent.eyebrow}
        </div>

        <h2 className="ab-closing-title">
          {aboutCtaContent.titleLines.map((line) => (
            <span className="ab-closing-line" key={line}>
              {line}
            </span>
          ))}
        </h2>

        <div className="ab-closing-actions">
          <Link className="ab-pill-btn" to={aboutCtaContent.primaryAction.to}>
            {aboutCtaContent.primaryAction.label}
            <span className="ab-pill-icon" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>

          <Link className="ab-text-link" to={aboutCtaContent.secondaryAction.to}>
            {aboutCtaContent.secondaryAction.label}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
