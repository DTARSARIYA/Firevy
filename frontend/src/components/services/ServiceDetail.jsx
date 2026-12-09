import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { expertiseGroups } from "../../data/servicesPage";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Cohesive UI-matched editorial preview card rendered in Firevy's palette
 * (#f4f4f1, #315cff, hairline grid) instead of mismatched stock photos.
 */
function ServiceVisualFrame({ service }) {
  const deliverables = service.deliverables?.slice(0, 3) || [];
  const tools = service.tools?.slice(0, 4) || service.tags?.slice(0, 4) || [];

  return (
    <div className="sp-ui-frame" aria-hidden="true">
      <div className="sp-ui-frame-grid" />

      <div className="sp-ui-frame-top">
        <span className="sp-ui-chip">
          <i />
          {service.group} · Firevy.Co
        </span>
        {service.timeline && (
          <span className="sp-ui-timeline">{service.timeline}</span>
        )}
      </div>

      <div className="sp-ui-window">
        <div className="sp-ui-window-bar">
          <span className="sp-ui-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="sp-ui-window-title">{service.title}</span>
        </div>

        <div className="sp-ui-window-body">
          <div className="sp-ui-bars">
            {deliverables.map((item, idx) => (
              <div className="sp-ui-bar-row" key={item.title}>
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <b>{item.title}</b>
                <i style={{ width: `${88 - idx * 14}%` }} />
              </div>
            ))}
          </div>

          <div className="sp-ui-stack-row">
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="sp-ui-frame-bottom">
        <span>{service.engagement || "Tailored Delivery"}</span>
        <strong>ISO 27001:2013</strong>
      </div>
    </div>
  );
}

/**
 * Rich detail page view (/services/:slug) for every service route in the
 * navbar dropdown and expertise matrix, with GSAP SplitText + ScrollTrigger
 * kinetic typography animations matching /services.
 */
export default function ServiceDetail({ service }) {
  const [openFaq, setOpenFaq] = useState(0);
  const pageRef = useRef(null);

  const parentGroup = expertiseGroups.find((g) => g.id === service.groupId);
  const relatedServices = parentGroup
    ? parentGroup.items.filter((item) => item.slug !== service.slug)
    : [];

  useLayoutEffect(() => {
    setOpenFaq(0);
    if (!pageRef.current) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let ctx;
    let cancelled = false;
    const splits = [];
    const hoverCleanups = [];

    const runAnimations = () => {
      if (cancelled || !pageRef.current) return;

      ctx = gsap.context(() => {
        // 1. Detail hero kinetic entrance
        const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });

        const backLink = pageRef.current.querySelector(".sp-back");
        if (backLink) {
          heroTl.from(backLink, { x: -12, opacity: 0, duration: 0.45 }, 0);
        }

        const heroLabel = pageRef.current.querySelector(
          ".sp-detail-hero .sp-hero-label"
        );
        if (heroLabel) {
          heroTl.from(heroLabel, { y: 16, opacity: 0, duration: 0.55 }, 0.05);
        }

        const detailTitle = pageRef.current.querySelector(".sp-detail-title");
        if (detailTitle) {
          const titleSplit = SplitText.create(detailTitle, {
            type: "lines,words,chars",
            mask: "lines",
            wordsClass: "sp-split-word",
          });
          splits.push(titleSplit);
          heroTl.from(
            titleSplit.chars,
            {
              yPercent: 115,
              rotateZ: 3,
              opacity: 0,
              duration: 0.9,
              stagger: { each: 0.015, from: "start" },
            },
            0.08
          );
        }

        const detailLead = pageRef.current.querySelector(".sp-detail-lead");
        if (detailLead) {
          const leadSplit = SplitText.create(detailLead, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "sp-split-word",
          });
          splits.push(leadSplit);
          heroTl.from(
            leadSplit.lines,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.85,
              ease: "power4.out",
              stagger: 0.08,
            },
            0.28
          );
        }

        const metaPills = pageRef.current.querySelectorAll(
          ".sp-detail-meta-pills span"
        );
        if (metaPills.length) {
          heroTl.from(
            metaPills,
            {
              y: 14,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
              stagger: 0.06,
            },
            0.4
          );
        }

        const uiFrame = pageRef.current.querySelector(".sp-ui-frame");
        if (uiFrame) {
          heroTl.from(
            uiFrame,
            { y: 24, opacity: 0, duration: 0.8, ease: "power3.out" },
            0.2
          );
        }

        // 2. Section headings — masked line reveals
        const headings = gsap.utils.toArray(
          ".sp-section-heading",
          pageRef.current
        );
        headings.forEach((heading) => {
          const headingSplit = SplitText.create(heading, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "sp-split-word",
          });
          splits.push(headingSplit);

          gsap.from(headingSplit.lines, {
            yPercent: 110,
            opacity: 0,
            duration: 0.85,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 3. Staggered cards & bullet points
        const cardGrids = gsap.utils.toArray(
          ".sp-deliverables-grid, .sp-process-grid, .sp-related-grid",
          pageRef.current
        );
        cardGrids.forEach((grid) => {
          const cards = grid.querySelectorAll(
            ".sp-process-card, .sp-related-card"
          );
          if (!cards.length) return;
          gsap.from(cards, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: grid,
              start: "top 86%",
              once: true,
            },
          });
        });

        const detailPoints = pageRef.current.querySelectorAll(
          ".sp-detail-points li"
        );
        if (detailPoints.length) {
          gsap.from(detailPoints, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ".sp-detail-points",
              start: "top 86%",
              once: true,
            },
          });
        }

        // 4. Related capability cards — hover character wave
        const relatedCards = gsap.utils.toArray(
          ".sp-related-card",
          pageRef.current
        );
        relatedCards.forEach((card) => {
          const titleEl = card.querySelector("h3");
          if (!titleEl) return;
          const cardSplit = SplitText.create(titleEl, {
            type: "words,chars",
            wordsClass: "sp-split-word",
          });
          splits.push(cardSplit);

          const onEnter = () => {
            if (window.matchMedia("(pointer: coarse)").matches) return;
            gsap.fromTo(
              cardSplit.chars,
              { y: 0 },
              {
                y: -4,
                duration: 0.22,
                ease: "power2.out",
                stagger: { each: 0.012, yoyo: true, repeat: 1 },
                overwrite: "auto",
              }
            );
          };

          card.addEventListener("mouseenter", onEnter);
          hoverCleanups.push(() =>
            card.removeEventListener("mouseenter", onEnter)
          );
        });

        // 5. Closing CTA oversized headline — masked char cascade
        const closingLines = gsap.utils.toArray(
          ".sp-closing-line",
          pageRef.current
        );
        if (closingLines.length) {
          const closingSplit = SplitText.create(closingLines, {
            type: "words,chars",
            wordsClass: "sp-split-word",
          });
          splits.push(closingSplit);

          gsap.from(closingSplit.chars, {
            yPercent: 115,
            rotateZ: 3,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.02,
            scrollTrigger: {
              trigger: ".sp-closing-title",
              start: "top 86%",
              once: true,
            },
          });
        }
      }, pageRef);

      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(runAnimations);
    } else {
      runAnimations();
    }

    return () => {
      cancelled = true;
      hoverCleanups.forEach((fn) => fn());
      splits.forEach((s) => s.revert());
      ctx?.revert();
    };
  }, [service.slug]);

  return (
    <div className="services-page" ref={pageRef} key={service.slug}>
      {/* Detail Hero Split */}
      <section className="sp-detail-hero">
        <div className="sp-shell">
          <Link className="sp-back" to="/services">
            <ArrowLeft size={15} /> All services
          </Link>

          <div className="sp-detail-hero-grid">
            <div className="sp-detail-copy">
              <div className="sp-hero-label">
                <span className="sp-dot" aria-hidden="true" />
                {service.group}
              </div>

              <h1 className="sp-hero-title sp-detail-title">
                {service.title}
              </h1>

              <p className="sp-detail-lead">{service.desc}</p>

              <div className="sp-detail-meta-pills">
                {service.timeline && <span>Timeline: {service.timeline}</span>}
                {service.engagement && <span>{service.engagement}</span>}
                <span>ISO 27001:2013 Aligned</span>
              </div>

              <div className="sp-detail-actions">
                <Link className="sp-cta-btn" to="/contact">
                  Discuss this service
                  <span className="sp-cta-icon" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <Link className="sp-text-link" to="/portfolio">
                  Explore case studies <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <ServiceVisualFrame service={service} />
          </div>
        </div>
      </section>

      {/* What You Get — Deliverables */}
      {service.deliverables?.length > 0 && (
        <section className="sp-detail-band">
          <div className="sp-shell">
            <div className="sp-rule" aria-hidden="true" />

            <div className="sp-section-split">
              <div>
                <div className="sp-hero-label">
                  <span className="sp-dot" aria-hidden="true" />
                  What&apos;s included
                </div>
                <h2 className="sp-section-heading">
                  Key deliverables built for real-world use.
                </h2>
              </div>
              <p className="sp-section-copy">
                Every {service.title.toLowerCase()} engagement is structured
                around clear artefacts, transparent reviews, and production
                readiness.
              </p>
            </div>

            <div className="sp-deliverables-grid">
              {service.deliverables.map((item, idx) => (
                <article className="sp-process-card" key={item.title}>
                  <div className="sp-process-top">
                    <span className="sp-process-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Core Focus & Capabilities Stack */}
      <section className="sp-detail-band">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />

          <div className="sp-outcomes-grid">
            <div>
              <div className="sp-hero-label">
                <span className="sp-dot" aria-hidden="true" />
                Core focus
              </div>
              <h2 className="sp-section-heading">
                How {service.title} moves your product forward.
              </h2>

              <div className="sp-tools-block">
                <span className="sp-tools-label">Capabilities &amp; stack</span>
                <div className="sp-detail-tags" style={{ margin: 0 }}>
                  {[...(service.tools || []), ...(service.tags || [])]
                    .filter((v, i, arr) => arr.indexOf(v) === i)
                    .map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                </div>
              </div>
            </div>

            <ul className="sp-detail-points" style={{ marginTop: 0 }}>
              {service.highlights.map((point) => (
                <li key={point}>
                  <span className="sp-check" aria-hidden="true">
                    <Check size={13} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Step Execution Workflow */}
      {service.process?.length > 0 && (
        <section className="sp-detail-band sp-detail-surface">
          <div className="sp-shell">
            <div className="sp-hero-label">
              <span className="sp-dot" aria-hidden="true" />
              Execution workflow
            </div>
            <h2 className="sp-section-heading">
              How we deliver {service.title}.
            </h2>

            <div className="sp-process-grid" style={{ marginTop: 36 }}>
              {service.process.map((step) => (
                <article
                  className="sp-process-card sp-card-white"
                  key={step.step}
                >
                  <div className="sp-process-top">
                    <span className="sp-process-num">{step.step}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service FAQs */}
      {service.faqs?.length > 0 && (
        <section className="sp-faq-section">
          <div className="sp-shell">
            <div className="sp-faq-layout">
              <div>
                <div className="sp-hero-label">
                  <span className="sp-dot" aria-hidden="true" />
                  Questions
                </div>
                <h2 className="sp-section-heading">
                  Frequently asked about {service.title}.
                </h2>
              </div>

              <div className="sp-faq-list">
                {service.faqs.map((faq, idx) => {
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
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="sp-detail-band">
          <div className="sp-shell">
            <div className="sp-rule" aria-hidden="true" />
            <div className="sp-work-head">
              <div>
                <div className="sp-hero-label">
                  <span className="sp-dot" aria-hidden="true" />
                  Related in {service.group}
                </div>
                <h2 className="sp-section-heading">Explore more capabilities.</h2>
              </div>
              <Link className="sp-text-link" to="/services">
                View all services <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="sp-related-grid">
              {relatedServices.map((rel, idx) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="sp-related-card"
                  data-cursor="arrow"
                >
                  <div className="sp-related-body">
                    <div className="sp-process-top">
                      <span className="sp-process-num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {rel.timeline && (
                        <span className="sp-process-time">{rel.timeline}</span>
                      )}
                    </div>
                    <h3>{rel.title}</h3>
                    <p>{rel.subtitle || rel.desc}</p>
                    <span className="sp-related-link">
                      Explore service <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sp-closing">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />
          <div className="sp-closing-inner">
            <div className="sp-closing-label">
              <span className="sp-dot" aria-hidden="true" />
              Ready to get started?
            </div>
            <h2 className="sp-closing-title">
              <span className="sp-closing-line">Let’s discuss</span>
              <span className="sp-closing-line">{service.title}</span>
            </h2>
            <Link className="sp-cta-btn" to="/contact">
              Start a conversation
              <span className="sp-cta-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
