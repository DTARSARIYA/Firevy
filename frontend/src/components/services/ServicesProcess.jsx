import React, { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import {
  engagementModels,
  servicesFaqs,
  servicesPageCta,
  servicesProcessSteps,
} from "../../data/servicesPage";
import { projects } from "../../data/projects";
import { ClosingDeviconBackdrop } from "./ServicesDevIcons";
import { InvertedCorner } from "../common/ShapePrimitives";

const WORK_IMAGES = {
  "nexaflow-enterprise-erp-portal": "/images/portfolio/hrms-app-services.png",
  "vantage-ai-ticket-triage-automation":
    "/images/portfolio/data-analytics-website.png",
  "medpulse-patient-clinician-suite": "/images/portfolio/health-mobile-app.png",
};

/**
 * Enriched Services page sections: How we work process, Engagement models,
 * Selected work showcase, FAQ accordion, and closing Shape CTA.
 */
export default function ServicesProcess() {
  const [openFaq, setOpenFaq] = useState(0);
  const featuredWork = projects.slice(0, 3);

  return (
    <>
      {/* How We Work & Engagement Models */}
      <section className="sp-process-section" id="how-we-work">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />

          <div className="sp-section-split">
            <div>
              <div className="sp-hero-label">
                <span className="sp-dot" aria-hidden="true" />
                How we work
              </div>
              <h2 className="sp-section-heading">
                From discovery to long-term product care.
              </h2>
            </div>

            <p className="sp-section-copy">
              No layers, no guesswork. Every project moves through clear weekly
              milestones with direct collaboration between your team and our
              designers, engineers, and QA leads.
            </p>
          </div>

          <div className="sp-process-grid">
            {servicesProcessSteps.map((step) => (
              <article className="sp-process-card" key={step.number}>
                <div className="sp-process-top">
                  <span className="sp-process-num">{step.number}</span>
                  <span className="sp-process-time">{step.timeline}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="sp-engagement-band">
            <div className="sp-hero-label">
              <span className="sp-dot" aria-hidden="true" />
              Ways to partner
            </div>
            <div className="sp-engagement-grid">
              {engagementModels.map((model) => (
                <article className="sp-engagement-card" key={model.number}>
                  <div className="sp-engagement-top">
                    <span className="sp-process-num">{model.number}</span>
                    <span className="sp-engagement-tag">{model.tag}</span>
                  </div>
                  <h3>{model.title}</h3>
                  <p>{model.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work Showcase */}
      <section className="sp-work-section">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />

          <div className="sp-work-head">
            <div>
              <div className="sp-hero-label">
                <span className="sp-dot" aria-hidden="true" />
                Selected work
              </div>
              <h2 className="sp-section-heading">
                Products built to perform at scale.
              </h2>
            </div>

            <Link className="sp-text-link" to="/portfolio">
              View all case studies <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="sp-work-grid">
            {featuredWork.map((project) => {
              const photo =
                WORK_IMAGES[project.slug] ||
                "/images/portfolio/data-analytics-website.png";
              const tags = [project.category, ...(project.deliverables || []).slice(0, 1)];
              return (
                <Link
                  key={project.slug}
                  to="/portfolio"
                  className="sp-work-card mbs-project-card"
                  data-cursor="arrow"
                >
                  <div
                    className="mbs-project-media"
                    style={{ marginBottom: 16 }}
                  >
                    <img src={photo} alt={project.title} loading="lazy" />
                    <div className="mbs-project-drawer">
                      <InvertedCorner
                        position="tl"
                        className="mbs-drawer-corner-l"
                      />
                      <InvertedCorner
                        position="tl"
                        className="mbs-drawer-corner-b"
                      />
                      {tags.map((tag) => (
                        <span key={tag} className="mbs-tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="sp-work-meta">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services FAQs */}
      <section className="sp-faq-section" id="services-faq">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />

          <div className="sp-faq-layout">
            <div>
              <div className="sp-hero-label">
                <span className="sp-dot" aria-hidden="true" />
                Common questions
              </div>
              <h2 className="sp-section-heading">
                Everything you need to know before we start.
              </h2>
              <p className="sp-section-copy">
                Transparent timelines, direct team access, and clear ownership
                from day one.
              </p>
            </div>

            <div className="sp-faq-list">
              {servicesFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    className={`sp-faq-row ${isOpen ? "is-open" : ""}`}
                    key={faq.q}
                  >
                    <button
                      type="button"
                      className="sp-faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <span className="sp-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    <div className="sp-faq-panel">
                      <div className="sp-faq-panel-inner">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="sp-closing">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />
          <div className="sp-closing-inner">
            <ClosingDeviconBackdrop />
            <div className="sp-closing-content">
              <div className="sp-closing-label">
                <span className="sp-dot" aria-hidden="true" />
                {servicesPageCta.eyebrow}
              </div>
              <h2 className="sp-closing-title">
                {servicesPageCta.titleLines.map((line) => (
                  <span className="sp-closing-line" key={line}>
                    {line}
                  </span>
                ))}
              </h2>
              <Link className="sp-cta-btn" to={servicesPageCta.action.to}>
                {servicesPageCta.action.label}
                <span className="sp-cta-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
