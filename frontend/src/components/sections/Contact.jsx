import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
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
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      source: "",
      message: "",
      newsletter: false,
    },
  });
  const source = watch("source");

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

  const submit = () => {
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
              <form
                className="mbs-contact-form"
                onSubmit={handleSubmit(submit)}
                noValidate
              >
                <div className="mbs-contact-form-row">
                  <div className="mbs-contact-field">
                    <input
                      className="mbs-contact-input"
                      placeholder="Name"
                      aria-label="Name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      {...register("name", {
                        required: "Please enter your name.",
                        minLength: {
                          value: 2,
                          message: "Name must be at least 2 characters.",
                        },
                        maxLength: {
                          value: 80,
                          message: "Name must be 80 characters or fewer.",
                        },
                        validate: (value) =>
                          value.trim().length > 0 || "Name cannot be blank.",
                      })}
                    />
                    {errors.name && (
                      <span
                        className="mbs-contact-error"
                        id="contact-name-error"
                        role="alert"
                      >
                        {errors.name.message}
                      </span>
                    )}
                  </div>
                  <div className="mbs-contact-field">
                    <input
                      className="mbs-contact-input"
                      type="email"
                      placeholder="Email Address"
                      aria-label="Email Address"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      {...register("email", {
                        required: "Please enter your email address.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Please enter a valid email address.",
                        },
                      })}
                    />
                    {errors.email && (
                      <span
                        className="mbs-contact-error"
                        id="contact-email-error"
                        role="alert"
                      >
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mbs-contact-form-row">
                  <div className="mbs-contact-field">
                    <input
                      className="mbs-contact-input"
                      type="tel"
                      placeholder="Phone (Optional)"
                      aria-label="Phone (Optional)"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      {...register("phone", {
                        validate: (value) => {
                          if (!value) return true;
                          const digits = value.replace(/\D/g, "");
                          return (
                            (/^\+?[\d\s().-]+$/.test(value) &&
                              digits.length >= 7 &&
                              digits.length <= 15) ||
                            "Please enter a valid phone number."
                          );
                        },
                      })}
                    />
                    {errors.phone && (
                      <span
                        className="mbs-contact-error"
                        id="contact-phone-error"
                        role="alert"
                      >
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                  <div className="mbs-contact-field">
                    <select
                      className={`mbs-contact-select${source ? "" : " is-placeholder"}`}
                      aria-label="How did you hear about Firevy?"
                      {...register("source")}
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
                  placeholder="Tell us about your project"
                  aria-label="Tell us about your project"
                  rows="5"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  {...register("message", {
                    required: "Please tell us about your project.",
                    minLength: {
                      value: 10,
                      message: "Please provide at least 10 characters.",
                    },
                    maxLength: {
                      value: 2000,
                      message: "Message must be 2000 characters or fewer.",
                    },
                    validate: (value) =>
                      value.trim().length >= 10 ||
                      "Please provide at least 10 non-space characters.",
                  })}
                />
                {errors.message && (
                  <span
                    className="mbs-contact-error"
                    id="contact-message-error"
                    role="alert"
                  >
                    {errors.message.message}
                  </span>
                )}

                <label className="mbs-contact-checkbox-row">
                  <input
                    type="checkbox"
                    className="mbs-contact-checkbox"
                    {...register("newsletter")}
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
