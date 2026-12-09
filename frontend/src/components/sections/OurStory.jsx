import React from "react";
import { motion } from "framer-motion";
import { storyContent } from "../../data/aboutData";

/**
 * Section 2: Sticky left studio metadata & heading, scrolling right
 * narrative manifesto, editable story block, and key studio metrics.
 */
export default function OurStory() {
  return (
    <section className="ab-story" id="our-story">
      <div className="ab-shell">
        <div className="ab-rule" aria-hidden="true" />

        <div className="ab-story-grid">
          <aside className="ab-story-aside">
            <div className="ab-label">
              <span className="ab-dot" aria-hidden="true" />
              {storyContent.eyebrow}
            </div>

            <h2 className="ab-story-heading">
              {storyContent.titleStart}
              <br />
              {storyContent.titleAccent}
            </h2>

            <dl className="ab-meta-list">
              {storyContent.notes.map((note) => (
                <div className="ab-meta-row" key={note.label}>
                  <dt>{note.label}</dt>
                  <dd>{note.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <motion.div
            className="ab-story-main"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="ab-story-lead">{storyContent.lead}</p>
            <p className="ab-story-copy">{storyContent.paragraphs[0]}</p>

            <div className="ab-story-note-box">
              <span className="ab-placeholder-pill">Our culture</span>
              <p>{storyContent.paragraphs[1]}</p>
            </div>

            <div className="ab-vision-card">
              <h3>{storyContent.visionHeading}</h3>
              <p>{storyContent.visionText}</p>
            </div>

            <div className="ab-metrics-row" aria-label="Studio highlights">
              {storyContent.metrics.map((metric) => (
                <div className="ab-metric-item" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
