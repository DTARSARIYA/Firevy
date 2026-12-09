import React, { useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { faqs } from "../data/faqs";
import "../styles/AboutPage.css";

gsap.registerPlugin(SplitText);

/**
 * Dedicated Frequently Asked Questions page (/faqs).
 */
export default function FaqsPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    if (!pageRef.current) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let ctx;
    const splits = [];
    document.fonts.ready.then(() => {
      if (!pageRef.current) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        const label = pageRef.current.querySelector(".contact-hero .ab-label");
        if (label) tl.from(label, { y: 18, opacity: 0, duration: 0.6 }, 0);

        const lines = gsap.utils.toArray(".contact-hero .ab-hero-line", pageRef.current);
        if (lines.length) {
          const split = SplitText.create(lines, {
            type: "words,chars",
            wordsClass: "ab-split-word",
          });
          splits.push(split);
          tl.from(
            split.chars,
            { yPercent: 115, opacity: 0, duration: 0.8, stagger: 0.015 },
            0.08
          );
        }
      }, pageRef);
    });

    return () => {
      splits.forEach((s) => s.revert());
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section className="section contact-section" id="faqs-page" ref={pageRef}>
      <div className="container">
        <div className="contact-hero">
          <div className="ab-label" style={{ color: "#000" }}>
            <span
              className="ab-label-dot"
              style={{ background: "#000" }}
              aria-hidden="true"
            />
            <span
              className="ab-dot"
              style={{ background: "#000" }}
              aria-hidden="true"
            />
            <span>ANYTHING ELSE?</span>
          </div>
          <h1 className="ab-hero-title">
            <span className="ab-hero-line ab-hero-line--blue">The answers to</span>
            <span className="ab-hero-line">your questions.</span>
          </h1>
        </div>

        <div className="faq-section" style={{ marginTop: 0 }}>
          <div className="faq-copy">
            <p className="faq-desc">
              Find quick answers to common questions about our process,
              timelines, pricing, and how we work with teams.
            </p>
            <Link to="/contact" className="btn faq-cta">
              <span>Still have questions? Contact us</span>
              <span className="faq-cta-icon" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>

          <div className="faq-list" id="faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faqs-page-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={`faq-item${isOpen ? " is-open" : ""}`}
                  style={{ animationDelay: `${0.08 + idx * 0.05}s` }}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-arrow" aria-hidden="true">
                      <ArrowDown size={16} />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className="faq-panel"
                    role="region"
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-panel-inner">
                      {item.paragraphs?.map((text, pIdx) => {
                        if (item.emailLink && text.includes(item.emailLink)) {
                          const [before, after] = text.split(item.emailLink);
                          return (
                            <p key={pIdx}>
                              {before}
                              <a href={`mailto:${item.emailLink}`}>
                                {item.emailLink}
                              </a>
                              {after}
                            </p>
                          );
                        }
                        return <p key={pIdx}>{text}</p>;
                      })}
                      {item.bullets && (
                        <ul>
                          {item.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                      {item.afterBullets?.map((text, aIdx) => (
                        <p key={aIdx}>{text}</p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
