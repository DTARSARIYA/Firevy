import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { faqs } from "../../data/faqs";
import SectionHead from "../common/SectionHead";
import { services } from "../../data/services";
import "../../styles/AboutPage.css";

gsap.registerPlugin(SplitText);

/**
 * Contact and project enquiry form section with submission confirmation state.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let ctx;
    const splits = [];
    document.fonts.ready.then(() => {
      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        const label = sectionRef.current.querySelector(
          ".contact-hero .ab-label",
        );
        if (label) tl.from(label, { y: 18, opacity: 0, duration: 0.6 }, 0);

        const lines = gsap.utils.toArray(
          ".contact-hero .ab-hero-line",
          sectionRef.current,
        );
        if (lines.length) {
          const split = SplitText.create(lines, {
            type: "words,chars",
            wordsClass: "ab-split-word",
          });
          splits.push(split);
          tl.from(
            split.chars,
            { yPercent: 115, opacity: 0, duration: 0.8, stagger: 0.015 },
            0.08,
          );
        }
      }, sectionRef);
    });

    return () => {
      splits.forEach((s) => s.revert());
      if (ctx) ctx.revert();
    };
  }, []);
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section contact-section" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-hero">
          <div className="ab-label" style={{ color: "#000" }}>
            <span
              className="ab-dot"
              style={{ background: "#000" }}
              aria-hidden="true"
            />
            LET&apos;S TALK
          </div>
          <h1 className="ab-hero-title">
            <span className="ab-hero-line ab-hero-line--blue">
              Have an idea?
            </span>
            <span className="ab-hero-line">
              Let&apos;s make it real.
              <a
                href="#contact-content"
                className="contact-hero-arrow"
                aria-label="Jump to project enquiry form"
              >
                <ArrowUpRight size={24} />
              </a>
            </span>
          </h1>
        </div>

        <div className="contact-grid" id="contact-content">
          <div className="contact-copy">
            <p className="contact-lead">
              Tell us what you&apos;re thinking. We&apos;ll help you work out a
              practical next step.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail">
                <span>
                  <Mail size={18} />
                </span>
                <div>
                  <small>EMAIL US</small>
                  <a href="mailto:contact@firevy.co">contact@firevy.co</a>
                </div>
              </div>
              <div className="contact-detail">
                <span>
                  <MapPin size={18} />
                </span>
                <div>
                  <small>WORKING WITH TEAMS</small>
                  <b>
                    2nd Floor , Opp. Vishal Nagar Society , Katargam, Surat -
                    395004
                  </b>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" id="contact-form" onSubmit={submit}>
            <div className="form-heading">
              <span>PROJECT ENQUIRY</span>
              <span className="form-dot"></span>
            </div>
            {sent ? (
              <div className="success-state">
                <div className="success-icon">
                  <Check size={25} />
                </div>
                <h3>Thanks for reaching out.</h3>
                <p>
                  Your message is ready. Connect this form to your backend or
                  email service to receive enquiries.
                </p>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setSent(false)}
                >
                  Send another message <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <label>
                    <span>Your name</span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={update}
                      placeholder="Jane Smith"
                      required
                    />
                  </label>
                  <label>
                    <span>Email address</span>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      placeholder="jane@company.com"
                      required
                    />
                  </label>
                </div>
                <label>
                  <span>What can we help with?</span>
                  <select
                    name="service"
                    value={form.service}
                    onChange={update}
                    required
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service.n}>{service.title}</option>
                    ))}
                    <option>Something else</option>
                  </select>
                </label>
                <label>
                  <span>Tell us a little about your project</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="A few details about your idea, goals or challenge..."
                    rows="5"
                    required
                  />
                </label>
                <div className="form-footer">
                  <small className="form-privacy">
                    We&apos;ll only use these details to respond to your
                    enquiry.
                  </small>
                  <button className="btn form-submit" type="submit">
                    <span>Send enquiry</span>
                    <span className="form-submit-icon" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </button>
                </div>
              </>
            )}
          </form>
        </div>

        <div className="studio-card">
          <div className="studio-copy">
            <h2 className="studio-title">Our Creative Studio</h2>
            <p className="studio-desc">
              We partner with ambitious teams across locations and time zones to
              design, build, and scale modern digital products with clarity and
              craft.
            </p>

            <div className="studio-meta">
              <div className="studio-meta-block">
                <small>STUDIO DETAILS</small>
                <div className="studio-address">
                  <MapPin size={16} />
                  <div>
                    <strong>
                      2nd Floor , Opp. Vishal Nagar Society , Katargam, Surat -
                      395004
                    </strong>
                  </div>
                </div>
              </div>

              <div className="studio-meta-block">
                <small>FOLLOW US</small>
                <div className="studio-socials">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Firevy on LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Firevy on GitHub"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Firevy on Instagram"
                  >
                    <Instagram size={16} />
                  </a>
                </div>
              </div>
            </div>

            <a href="mailto:contact@firevy.co" className="btn studio-btn">
              <Mail size={16} />
              <span>Email our team</span>
              <span className="studio-btn-icon" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </div>

          <div className="studio-media">
            <img
              src="/studio-office.jpg"
              alt="Firevy creative studio workspace"
            />
          </div>
        </div>

        <div className="faq-section" id="faq">
          <div className="faq-copy">
            <div className="faq-eyebrow" style={{ color: "#000" }}>
              <span
                className="faq-eyebrow-dot"
                style={{ background: "#000" }}
                aria-hidden="true"
              />
              <span>ANYTHING ELSE?</span>
            </div>
            <h2 className="faq-title">The answers to your questions.</h2>
            <p className="faq-desc">
              Find quick answers to common questions about our process,
              timelines, pricing, and how we work with teams.
            </p>
            <Link to="/faqs" className="btn faq-cta">
              <span>View All FAQs</span>
              <span className="faq-cta-icon" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>

          <div className="faq-list" id="faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={`faq-item${isOpen ? " is-open" : ""}`}
                  style={{ animationDelay: `${0.12 + idx * 0.06}s` }}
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
