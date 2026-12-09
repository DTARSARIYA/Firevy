import React, { useLayoutEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { faqs } from "../data/faqs";
import { GooeyButton } from "../components/common/ShapePrimitives";
import "../styles/ContactPage.css";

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
        const label = pageRef.current.querySelector(".mbs-contact-eyebrow");
        if (label) tl.from(label, { y: 16, opacity: 0, duration: 0.55 }, 0);

        const lines = gsap.utils.toArray(
          ".mbs-contact-title-text",
          pageRef.current,
        );
        if (lines.length) {
          const split = SplitText.create(lines, {
            type: "words,chars",
            wordsClass: "ab-split-word",
          });
          splits.push(split);
          tl.from(
            split.chars,
            { yPercent: 115, opacity: 0, duration: 0.75, stagger: 0.014 },
            0.06,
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
    <section className="mbs-contact-page" id="faqs-page" ref={pageRef}>
      <div className="mbs-container">
        <div className="mbs-contact-hero">
          <div className="mbs-contact-hero-left">
            <div className="mbs-contact-eyebrow">
              <span className="mbs-contact-eyebrow-dot" aria-hidden="true" />
              <span>ANYTHING ELSE?</span>
            </div>
            <h1 className="mbs-contact-title">
              <span className="mbs-contact-title-line mbs-contact-title-line--indented mbs-contact-title-text">
                The answers to
              </span>
              <span className="mbs-contact-title-line mbs-contact-title-text">
                your questions.
              </span>
            </h1>
          </div>
        </div>

        <div className="faq-section" style={{ marginTop: 0 }}>
          <div className="faq-copy">
            <p className="faq-desc">
              Find quick answers to common questions about our process,
              timelines, pricing, and how we work with teams.
            </p>
            <GooeyButton to="/contact" variant="lime">
              Still have questions? Contact us
            </GooeyButton>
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
