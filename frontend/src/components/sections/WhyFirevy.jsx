import React from "react";
import { motion } from "framer-motion";
import { whyChooseItems } from "../../data/aboutData";
import { industries } from "../../data/industries";

/**
 * Section 5: "What we stand for" 2x2 ethos grid + infinite horizontal
 * sector marquee mirroring MadeByShape's client/expertise ticker.
 */
export default function WhyFirevy() {
  return (
    <section className="ab-why" id="why-firevy">
      <div className="ab-shell">
        <div className="ab-rule" aria-hidden="true" />

        <div className="ab-why-grid">
          <div className="ab-why-lead">
            <div className="ab-label">
              <span className="ab-dot" aria-hidden="true" />
              What we stand for
            </div>
            <h2 className="ab-section-title">
              Built on clarity,
              <br />
              craft, and trust.
            </h2>
            <p className="ab-why-sub">
              We focus on what actually helps teams ship better digital
              products—creative thinking, dependable engineering, and honest
              collaboration.
            </p>

            <div className="ab-why-commitment">
              <span>
                <span className="ab-dot" aria-hidden="true" />
                Our commitment
              </span>
              <p>
                No unnecessary complexity. No technology for technology&apos;s
                sake. Just focused collaboration and work that makes a
                difference.
              </p>
            </div>
          </div>

          <div className="ab-why-cards">
            {whyChooseItems.map((item, index) => (
              <motion.article
                key={item.number}
                className="ab-why-card"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <span className="ab-why-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="ab-marquee-wrap" aria-label="Industries we partner with">
          <div className="ab-marquee-track">
            {[0, 1].map((dupIndex) => (
              <div
                className="ab-marquee-group"
                key={dupIndex}
                aria-hidden={dupIndex === 1}
              >
                {industries.map((industry) => (
                  <span className="ab-marquee-item" key={`${dupIndex}-${industry}`}>
                    {industry}
                    <i className="ab-marquee-dot" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
