import React, { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { approachSteps } from "../../data/aboutData";

/**
 * Section 3: Oversized Shape display heading ("Approach") paired with a
 * sticky intro column and 5 interactive numbered hairline rows.
 */
export default function OurApproach() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="ab-approach" id="our-approach">
      <div className="ab-shell">
        <div className="ab-rule" aria-hidden="true" />

        <div className="ab-label">
          <span className="ab-dot" aria-hidden="true" />
          Our approach
        </div>

        <h2 className="ab-giant-word">Approach</h2>

        <div className="ab-approach-body">
          <div className="ab-approach-intro">
            <h3 className="ab-approach-desc">
              A clear path from idea to impact, built on honest collaboration.
            </h3>
            <p className="ab-approach-sub">
              Every engagement follows five focused stages designed to remove
              guesswork and keep strategy, design, and engineering aligned.
            </p>
            <Link className="ab-pill-btn" to="/contact">
              Discuss your project
              <span className="ab-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          <div className="ab-approach-list" role="list">
            {approachSteps.map((step, index) => {
              const isOpen = activeIndex === index;
              return (
                <motion.div
                  key={step.number}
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
                    onClick={() => setActiveIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="ab-approach-num">{step.number}</span>
                    <div className="ab-approach-heading">
                      <h3>{step.title}</h3>
                      <p>{step.summary}</p>
                    </div>
                    <span className="ab-approach-toggle" aria-hidden="true">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <div className="ab-approach-panel">
                    <div className="ab-approach-panel-inner">
                      <p>{step.detail}</p>
                      <span className="ab-focus-chip">{step.focus}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
