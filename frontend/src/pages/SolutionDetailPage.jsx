import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Minus,
  Plus,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";
import { solutions } from "../data/solutions";
import "../styles/AboutPage.css";
import "../styles/AboutPageDetails.css";
import "../styles/SolutionDetailPage.css";

function useReveal(key) {
  const pageRef = useRef(null);

  useEffect(() => {
    const elements = pageRef.current?.querySelectorAll(".ap-reveal");

    if (!elements?.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [key]);

  return pageRef;
}

export default function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = solutions.find((item) => item.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);
  const pageRef = useReveal(slug);

  useEffect(() => {
    setOpenFaq(0);
  }, [slug]);

  if (!solution) {
    return (
      <main className="solution-detail-page about-page ap-page">
        <section className="ab-sub-hero sd-not-found">
          <div className="ab-shell">
            <div className="ab-label">
              <span className="ab-dot" aria-hidden="true" />
              404 — SOLUTION NOT FOUND
            </div>
            <h1 className="ab-sub-title">Let&apos;s find the right solution.</h1>
            <p className="ab-sub-subtitle">
              The solution you&apos;re looking for may have moved or is
              unavailable.
            </p>
            <div className="ab-closing-actions sd-not-found-actions">
              <Link to="/contact" className="ab-pill-btn">
                Contact Firevy
                <span className="ab-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
              <Link to="/solutions" className="ab-text-link">
                <ArrowLeft size={16} /> Explore solutions
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const relatedSolutions = solutions
    .filter((item) => item.slug !== solution.slug)
    .slice(0, 3);

  return (
    <main className="solution-detail-page about-page ap-page" ref={pageRef}>
      {/* =========================================
          SECTION 1: HERO & SHOWCASE BANNER
         ========================================= */}
      <section className="ab-hero sd-hero">
        <div className="ab-shell">
          <div className="ab-sub-topbar">
            <Link to="/solutions" className="ab-sub-back">
              <ArrowLeft size={15} /> All solutions
            </Link>
            <span className="ab-sub-tab is-active">
              {solution.category} · SOLUTION {solution.number}
            </span>
          </div>

          <div className="ab-label">
            <span className="ab-dot" aria-hidden="true" />
            {solution.category}
          </div>

          <motion.h1
            className="ab-hero-title sd-hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {solution.title}
          </motion.h1>

          <div className="ab-hero-split">
            <div className="ab-hero-principles" aria-label="Solution highlights">
              <div className="ab-principle-item">
                <span className="ab-principle-num">01</span>
                <span aria-hidden="true">/</span>
                <span className="ab-principle-label">
                  Custom-built experiences
                </span>
              </div>
              <div className="ab-principle-item">
                <span className="ab-principle-num">02</span>
                <span aria-hidden="true">/</span>
                <span className="ab-principle-label">Scalable technology</span>
              </div>
              <div className="ab-principle-item">
                <span className="ab-principle-num">03</span>
                <span aria-hidden="true">/</span>
                <span className="ab-principle-label">
                  Strategy · Design · Development
                </span>
              </div>
            </div>

            <motion.div
              className="ab-hero-lead-col"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="ab-hero-lead">{solution.subtitle}</p>
              <p className="ab-hero-body">{solution.description}</p>

              <div className="sd-hero-actions">
                <Link to="/contact" className="ab-pill-btn">
                  Start your project
                  <span className="ab-pill-icon" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <a href="#solution-overview" className="ab-text-link">
                  Explore solution <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="ab-showcase-frame"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src={solution.image}
              alt={solution.title}
              className="ab-showcase-img"
            />
            <div className="ab-showcase-grid" aria-hidden="true" />
            <div className="ab-showcase-glow" aria-hidden="true" />

            <div className="ab-showcase-top">
              <span className="ab-showcase-tag">
                <i aria-hidden="true" />
                SOLUTION {solution.number} — {solution.category.toUpperCase()}
              </span>
              <div className="ab-showcase-pills">
                {solution.technologies.slice(0, 4).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="ab-showcase-bottom">
              <h2 className="ab-showcase-statement">
                Built around your vision.
              </h2>
              <div className="ab-showcase-stamp" aria-hidden="true">
                <span>Strategy</span>
                <b>
                  Design &amp;
                  <br />
                  Build
                </b>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: OVERVIEW & KEY METRICS SPLIT
         ========================================= */}
      <section className="ab-story" id="solution-overview">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />

          <div className="ab-story-grid">
            <aside className="ab-story-aside">
              <div className="ab-label">
                <span className="ab-dot" aria-hidden="true" />
                01 / Overview
              </div>

              <h2 className="ab-story-heading">
                Ideas into
                <br />
                digital experiences.
              </h2>

              <dl className="ab-meta-list">
                <div className="ab-meta-row">
                  <dt>Category</dt>
                  <dd>{solution.category}</dd>
                </div>
                <div className="ab-meta-row">
                  <dt>Solution</dt>
                  <dd>#{solution.number}</dd>
                </div>
                <div className="ab-meta-row">
                  <dt>Delivery</dt>
                  <dd>Custom-built &amp; scalable</dd>
                </div>
                <div className="ab-meta-row">
                  <dt>Core Stack</dt>
                  <dd>{solution.technologies.slice(0, 3).join(", ")}</dd>
                </div>
              </dl>
            </aside>

            <motion.div
              className="ab-story-main"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="ab-story-lead">{solution.overview}</p>

              <div className="ab-story-note-box">
                <span className="ab-placeholder-pill">
                  Strategy · Design · Development
                </span>
                <p>
                  Every feature is planned around your users, business goals and
                  the way your organisation works—delivering connected,
                  scalable experiences.
                </p>
              </div>

              <div>
                <Link to="/contact" className="ab-text-link">
                  Discuss your idea <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="ab-metrics-row" aria-label="Solution scope">
                <div className="ab-metric-item">
                  <strong>{solution.features.length}</strong>
                  <span>Core platform features</span>
                </div>
                <div className="ab-metric-item">
                  <strong>{solution.benefits.length}</strong>
                  <span>Key business benefits</span>
                </div>
                <div className="ab-metric-item">
                  <strong>{solution.process.length}</strong>
                  <span>Delivery process stages</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: WHAT WE BUILD (FEATURES GRID)
         ========================================= */}
      <section className="ap-services sd-surface-band">
        <div className="ap-container">
          <div className="ap-section-heading is-centered ap-reveal">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              02 / WHAT WE BUILD
            </span>
            <h2>
              Powerful features.
              <br />
              Purposeful experiences.
            </h2>
            <p>
              Every feature is planned around your users, business goals and the
              way your organisation works.
            </p>
          </div>

          <div className="ap-services-grid">
            {solution.features.map((feature, index) => (
              <article
                className="ap-service-card sd-card ap-reveal"
                key={feature}
                style={{ "--ap-delay": `${index * 70}ms` }}
              >
                <div className="ap-service-top">
                  <div className="ap-icon-box">
                    <CheckCircle2 size={22} />
                  </div>
                  <span className="ap-card-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{feature}</h3>
                <p>
                  Designed to make your {solution.category.toLowerCase()}{" "}
                  solution more connected, accessible and effective.
                </p>

                <div className="ap-service-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: BUSINESS BENEFITS
         ========================================= */}
      <section className="ap-culture sd-benefits-band">
        <div className="ap-container ap-culture-grid">
          <div className="ap-culture-copy ap-reveal">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              03 / BUSINESS BENEFITS
            </span>
            <h2>
              Technology that moves your business
              <span> forward.</span>
            </h2>
            <p>
              Build a solution that supports your operations and creates better
              experiences for the people who use it.
            </p>

            <ul>
              {solution.benefits.map((benefit) => (
                <li key={benefit}>
                  <CheckCircle2 size={19} />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="ap-culture-visual ap-reveal">
            <img src={solution.image} alt={solution.title} loading="lazy" />
            <div className="ap-culture-image-overlay" />
            <div className="ap-culture-image-content">
              <span>YOUR VISION</span>
              <h3>
                Technology
                <br />
                with purpose.
              </h3>
            </div>
            <div className="ap-culture-tag">
              <Target size={19} />
              {solution.category}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: OUR APPROACH / PROCESS
         ========================================= */}
      <section className="ab-approach sd-process-band" id="solution-process">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />

          <div className="ab-label">
            <span className="ab-dot" aria-hidden="true" />
            04 / Our approach
          </div>

          <h2 className="ab-giant-word">Process</h2>

          <div className="ab-approach-body">
            <div className="ab-approach-intro">
              <h3 className="ab-approach-desc">From first idea to launch.</h3>
              <p className="ab-approach-sub">
                A clear, collaborative process helps turn your requirements into
                a working digital product.
              </p>
              <Link className="ab-pill-btn" to="/contact">
                Start your project
                <span className="ab-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="ab-approach-list" role="list">
              {solution.process.map((step, index) => (
                <motion.div
                  key={step}
                  role="listitem"
                  className="ab-approach-row"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                >
                  <div className="ab-approach-trigger sd-process-row">
                    <span className="ab-approach-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="ab-approach-heading">
                      <h3>{step}</h3>
                    </div>
                    <span className="ab-approach-toggle" aria-hidden="true">
                      <CheckCircle2 size={15} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: TECHNOLOGY STACK BAND
         ========================================= */}
      <section className="ap-recognition">
        <div className="ap-container">
          <div className="ap-recognition-heading ap-reveal">
            <div>
              <span className="ap-eyebrow">05 / TECHNOLOGY</span>
              <h2>Powered by the right technology.</h2>
            </div>
            <Code2 size={46} />
          </div>

          <div className="ap-recognition-grid">
            {solution.technologies.map((technology, index) => (
              <div
                className="ap-recognition-item ap-reveal"
                key={technology}
                style={{ "--ap-delay": `${index * 60}ms` }}
              >
                <Code2 size={20} />
                <span>{technology}</span>
              </div>
            ))}
          </div>

          <p className="ap-recognition-note">
            We select technologies according to your product requirements,
            integrations and future growth plans.
          </p>
        </div>
      </section>

      {/* =========================================
          SECTION 7: FAQS ACCORDION
         ========================================= */}
      <section className="ab-approach sd-faq-band">
        <div className="ab-shell">
          <div className="ab-approach-body sd-faq-body">
            <div className="ab-approach-intro">
              <div className="ab-label">
                <span className="ab-dot" aria-hidden="true" />
                06 / FAQs
              </div>
              <h2 className="ab-section-title">
                Questions worth
                <br />
                asking.
              </h2>
              <p className="ab-why-sub">
                Some useful answers to help you plan your next digital project.
              </p>
            </div>

            <div className="ab-approach-list" role="list">
              {solution.faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <motion.div
                    key={faq.question}
                    role="listitem"
                    className={`ab-approach-row ${isOpen ? "is-active" : ""}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                  >
                    <button
                      type="button"
                      className="ab-approach-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="ab-approach-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="ab-approach-heading">
                        <h3>{faq.question}</h3>
                      </div>
                      <span className="ab-approach-toggle" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <div className="ab-approach-panel">
                      <div className="ab-approach-panel-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 8: RELATED SOLUTIONS
         ========================================= */}
      <section className="sd-related-band">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />

          <div className="ab-team-head">
            <div>
              <div className="ab-label">
                <span className="ab-dot" aria-hidden="true" />
                07 / Explore more
              </div>
              <h2 className="ab-section-title">
                More ways to
                <br />
                build what&apos;s next.
              </h2>
            </div>

            <Link to="/solutions" className="ab-text-link">
              All solutions <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="ab-gallery-grid">
            {relatedSolutions.map((item, index) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <Link
                  to={`/solutions/${item.slug}`}
                  className="ab-gallery-card sd-related-card"
                >
                  <div className="ab-gallery-media">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <div className="ab-gallery-info sd-related-info">
                    <div>
                      <span className="ab-gallery-cat">{item.category}</span>
                      <h3>{item.title}</h3>
                    </div>
                    <span className="sd-related-arrow" aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 9: CLOSING CTA
         ========================================= */}
      <section className="ab-closing">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />
          <div className="ab-label">
            <span className="ab-dot" aria-hidden="true" />
            Have an ambitious idea?
          </div>

          <h2 className="ab-closing-title">
            Let&apos;s build something
            <br />
            remarkable together.
          </h2>

          <p className="sd-closing-copy">
            Tell us what you&apos;re imagining. We&apos;ll help you explore the
            right digital solution.
          </p>

          <div className="ab-closing-actions">
            <Link to="/contact" className="ab-pill-btn">
              Let&apos;s talk about your project
              <span className="ab-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
