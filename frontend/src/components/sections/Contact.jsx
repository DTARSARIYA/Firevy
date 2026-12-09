import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { faqs } from "../../data/faqs";
import { GooeyButton } from "../common/ShapePrimitives";
import "../../styles/ContactPage.css";

gsap.registerPlugin(SplitText);

const HEAR_ABOUT_OPTIONS = [
  "Google Search",
  "Instagram",
  "LinkedIn",
  "Referral / Word of mouth",
  "Clutch / Design Directory",
  "Other",
];

/**
 * Contact and project enquiry page section matching the MadeByShape layout.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [playerActive, setPlayerActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    message: "",
    newsletter: false,
  });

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
        const label = sectionRef.current.querySelector(".mbs-contact-eyebrow");
        if (label) tl.from(label, { y: 16, opacity: 0, duration: 0.55 }, 0);

        const lines = gsap.utils.toArray(
          ".mbs-contact-title-text",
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
            { yPercent: 115, opacity: 0, duration: 0.75, stagger: 0.014 },
            0.06,
          );
        }
      }, sectionRef);
    });

    return () => {
      splits.forEach((s) => s.revert());
      if (ctx) ctx.revert();
    };
  }, []);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const handlePlayInCard = () => {
    const video = videoRef.current;
    if (!video) return;
    setPlayerActive(true);
    setIsPaused(false);
    video.currentTime = 0;
    video.loop = false;
    video.muted = false;
    video.play().catch(() => {
      video.muted = true;
      video.play();
    });
  };

  const handleTogglePause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !playerActive) return;
    setCurrentTime(video.currentTime || 0);
    if (video.duration) {
      setProgress((video.currentTime / video.duration) * 100);
    }
  };

  const handleVideoEnded = () => {
    const video = videoRef.current;
    setPlayerActive(false);
    setIsPaused(false);
    setCurrentTime(0);
    setProgress(0);
    if (video) {
      video.muted = true;
      video.loop = true;
      video.play();
    }
  };

  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <section
      className="mbs-contact-page"
      id="contact"
      ref={sectionRef}
    >
      <div className="mbs-container">
        {/* HERO ROW */}
        <div className="mbs-contact-hero">
          <div className="mbs-contact-hero-left">
            <div className="mbs-contact-eyebrow">
              <span className="mbs-contact-eyebrow-dot" aria-hidden="true" />
              <span>Contact</span>
            </div>

            <h1 className="mbs-contact-title">
              <span className="mbs-contact-title-line mbs-contact-title-line--indented mbs-contact-title-text">
                It&apos;s nice to
              </span>
              <span className="mbs-contact-title-line mbs-contact-title-line--bottom">
                <span className="mbs-contact-title-text">meet ya</span>
                <a
                  href="#contact-form"
                  className="mbs-contact-arrow-badge"
                  aria-label="Jump to project enquiry form"
                >
                  <ArrowDownRight aria-hidden="true" />
                </a>
              </span>
            </h1>
          </div>

          <div className="mbs-contact-media-card">
            <video
              ref={videoRef}
              className="mbs-contact-media-video"
              src="/videos/showreel.mp4"
              autoPlay
              muted
              loop={!playerActive}
              playsInline
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleVideoEnded}
            />

            {!playerActive ? (
              <button
                type="button"
                className="mbs-contact-media-play"
                onClick={handlePlayInCard}
                aria-label="Play studio video"
              >
                <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />
              </button>
            ) : (
              <>
                <div className="mbs-contact-media-controls">
                  <button
                    type="button"
                    className="mbs-contact-media-pause"
                    onClick={handleTogglePause}
                    aria-label={isPaused ? "Resume video" : "Pause video"}
                  >
                    {isPaused ? (
                      <Play size={13} fill="currentColor" style={{ marginLeft: 1 }} />
                    ) : (
                      <Pause size={13} fill="currentColor" />
                    )}
                  </button>
                  <span className="mbs-contact-media-time">
                    {formatTime(currentTime)}
                  </span>
                </div>
                <div className="mbs-contact-media-progress-track">
                  <div
                    className="mbs-contact-media-progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* TWO-COLUMN CONTACT CONTENT */}
        <div className="mbs-contact-grid" id="contact-content">
          <div className="mbs-contact-intro">
            <p className="mbs-contact-lead">
              For general enquiries, please fill out the form to get in touch.
              Alternatively, if you want to explore our capabilities first —
              head over to our services page for a closer look at how we work.
            </p>

            <div className="mbs-contact-alt-cta">
              <GooeyButton to="/services" variant="lime" icon="arrow">
                Explore Services
              </GooeyButton>
            </div>

            <div className="mbs-contact-hate">
              <span>Hate contact forms?</span>
              <a href="mailto:contact@firevy.co">contact@firevy.co</a>
            </div>
          </div>

          <div id="contact-form">
            {sent ? (
              <div className="mbs-contact-success">
                <div className="mbs-contact-success-icon">
                  <Check size={22} />
                </div>
                <h3>Thanks for reaching out.</h3>
                <p>
                  We&apos;ve received your enquiry and will get back to you
                  within one working day.
                </p>
                <GooeyButton
                  type="button"
                  variant="dark"
                  icon="arrow"
                  onClick={() => setSent(false)}
                >
                  Send another message
                </GooeyButton>
              </div>
            ) : (
              <form className="mbs-contact-form" onSubmit={submit}>
                <div className="mbs-contact-form-row">
                  <div className="mbs-contact-field">
                    <input
                      className="mbs-contact-input"
                      name="name"
                      value={form.name}
                      onChange={update}
                      placeholder="Name"
                      aria-label="Name"
                      required
                    />
                  </div>
                  <div className="mbs-contact-field">
                    <input
                      className="mbs-contact-input"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      placeholder="Email Address"
                      aria-label="Email Address"
                      required
                    />
                  </div>
                </div>

                <div className="mbs-contact-form-row">
                  <div className="mbs-contact-field">
                    <input
                      className="mbs-contact-input"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={update}
                      placeholder="Phone (Optional)"
                      aria-label="Phone (Optional)"
                    />
                  </div>
                  <div className="mbs-contact-field">
                    <select
                      className={`mbs-contact-select${form.source ? "" : " is-placeholder"}`}
                      name="source"
                      value={form.source}
                      onChange={update}
                      aria-label="How did you hear about Firevy?"
                    >
                      <option value="">How did you hear about Firevy?</option>
                      {HEAR_ABOUT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="mbs-contact-select-chevron"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <textarea
                  className="mbs-contact-textarea"
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell us about your project"
                  aria-label="Tell us about your project"
                  rows="5"
                  required
                />

                <label className="mbs-contact-checkbox-row">
                  <input
                    type="checkbox"
                    className="mbs-contact-checkbox"
                    name="newsletter"
                    checked={form.newsletter}
                    onChange={update}
                  />
                  <span>
                    Subscribe to our newsletter for all the latest Firevy
                    updates!
                  </span>
                </label>

                <p className="mbs-contact-privacy">
                  By submitting this form I accept the Privacy Policy of this
                  site.
                </p>

                <GooeyButton type="submit" variant="dark" icon="arrow">
                  Send Message
                </GooeyButton>
              </form>
            )}
          </div>
        </div>

        {/* STUDIO CARD */}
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

            <GooeyButton href="mailto:contact@firevy.co" variant="lime">
              Email our team
            </GooeyButton>
          </div>

          <div className="studio-media">
            <img
              src="/studio-office.jpg"
              alt="Firevy creative studio workspace"
            />
          </div>
        </div>

        {/* FAQ SECTION */}
        <div className="faq-section" id="faq">
          <div className="faq-copy">
            <div className="faq-eyebrow">
              <span className="faq-eyebrow-dot" aria-hidden="true" />
              <span>ANYTHING ELSE?</span>
            </div>
            <h2 className="faq-title">The answers to your questions.</h2>
            <p className="faq-desc">
              Find quick answers to common questions about our process,
              timelines, pricing, and how we work with teams.
            </p>
            <GooeyButton to="/faqs" variant="lime">
              View All FAQs
            </GooeyButton>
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
