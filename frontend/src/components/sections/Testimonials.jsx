import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { testimonials } from "../../data/aboutData";

/**
 * Section 6: Surface-toned editorial testimonials reader with round Shape
 * arrow controls matching StudioSlider.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = testimonials.length;
  const current = testimonials[active];

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section className="ab-testimonials" id="testimonials">
      <div className="ab-shell">
        <div className="ab-testimonials-grid">
          <div className="ab-testimonials-intro">
            <div className="ab-label">
              <span className="ab-dot" aria-hidden="true" />
              Testimonials
            </div>

            <h2>Words from the teams we partner with.</h2>
            <p>
              Client feedback focused on clear communication, dependable
              delivery, and real-world product outcomes.
            </p>

            {total > 1 && (
              <div
                className="ab-testimonials-controls"
                aria-label="Testimonial navigation"
              >
                <button
                  type="button"
                  className="ab-round-btn"
                  onClick={prev}
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft size={16} />
                </button>
                <span className="ab-testimonial-counter">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="ab-round-btn"
                  onClick={next}
                  aria-label="Next testimonial"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>

          <motion.div
            key={current.id}
            className="ab-testimonial-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="ab-testimonial-top">
              <span className="ab-quote-badge" aria-hidden="true">
                <Quote size={17} />
              </span>
              {current.isPlaceholder && (
                <span className="ab-placeholder-pill">
                  Editable testimonial placeholder
                </span>
              )}
              <span className="ab-testimonial-tag">{current.projectTag}</span>
            </div>

            <blockquote className="ab-testimonial-quote">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="ab-testimonial-author">
              <strong>{current.author}</strong>
              <span>{current.role}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
