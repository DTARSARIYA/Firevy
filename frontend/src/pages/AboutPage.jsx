import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, Pause, Play, X } from "lucide-react";
import { GooeyButton, InvertedCorner } from "../components/common/ShapePrimitives";
import TeamPortraitCard from "../components/common/TeamPortraitCard";
import BlogAndAiBand from "../components/sections/BlogAndAiBand";
import {
  aboutHeroContent,
  ourTeamPageData,
  storyContent,
  teamMembers,
  testimonials,
} from "../data/aboutData";
import showreelVideo from "../assets/videos/showreel.mp4";
import workBrandVideo from "../assets/videos/work-brand.mp4";
import teamImg from "../assets/about/team.jpeg";
import cultureImg from "../assets/about/our_culture.JPG";
import tushilImg from "../assets/about/Tushil_mayani.JPG";
import yashImg from "../assets/about/Yash_Mayani.JPG";
import sahajImg from "../assets/about/Sahaj_Maniya.JPG";
import purviImg from "../assets/about/Purvi.JPG";
import rutvikImg from "../assets/about/Rutvik.JPG";
import kreniImg from "../assets/about/Kreni.jpg";
import officeImg from "../assets/studio-office.jpg";
import "../styles/MadeByShapeAbout.css";
const ARC_PHOTOS = [
  { src: teamImg, alt: "Firevy studio collaboration" },
  { src: tushilImg, alt: "Mr. Tushil Mayani — CEO & Co-Founder" },
  { src: cultureImg, alt: "Life and culture at Firevy" },
  { src: yashImg, alt: "Mr. Yash Mayani — CTO & Co-Founder" },
  { src: sahajImg, alt: "Sahaj Maniya — HR Lead & Project Manager" },
  { src: officeImg, alt: "Firevy creative studio workspace" },
  { src: purviImg, alt: "Purvi Pipaliya — Firevy team" },
  { src: rutvikImg, alt: "Rutvik — Firevy team" },
  { src: kreniImg, alt: "Kreni — Firevy team" },
];

const LAURELS = [
  { title: "5.0 Google", sub: "From 69 client reviews" },
  { title: "23+ Years", sub: "Crafting since 2002" },
  { title: "2800+ Clients", sub: "Across 30+ countries" },
  { title: "1500+ Projects", sub: "Products & platforms" },
  { title: "ISO 27001", sub: "2013 Security certified" },
];

const STATS_FOUR = [
  {
    label: "Global clients",
    value: "2800+",
    desc: "Startups, digital agencies and enterprises served worldwide.",
  },
  {
    label: "Products shipped",
    value: "1500+",
    desc: "Web platforms, mobile apps, cloud migrations and AI tools.",
  },
  {
    label: "Engineering craft",
    value: "23+",
    desc: "Years of dependable software delivery since 2002.",
  },
  {
    label: "Security standard",
    value: "98%",
    desc: "Long-term partner retention backed by ISO 27001 quality.",
  },
];

const CLIENT_TILES = [
  "Google",
  "Microsoft",
  "Amazon",
  "Adani",
  "Meta",
  "IBM",
  "NVIDIA",
  "Oracle",
  "Salesforce",
  "Clutch",
];

/**
 * 1:1 MadeByShape-cloned Firevy About Page (/about)
 * featuring tilted photo arc, editorial story + 5 laurels, full-width showreel,
 * staggered team cards, 4-column stats, dark client showcase, behind-the-scenes
 * video cutout, reviews grid, culture split, blog carousel, and AI collage.
 */
export default function AboutPage({ compactTop = false }) {
  const showreelRef = useRef(null);
  const wheelContainerRef = useRef(null);
  const wheelInnerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [modalVideo, setModalVideo] = useState(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const setupWheel = () => {
      const container = wheelContainerRef.current;
      const innerContainer = wheelInnerRef.current;
      if (!container || !innerContainer) return () => {};

      const width = window.innerWidth;
      const config =
        width < 768
          ? {
              duration: 150,
              repeatDelay: 7.5,
              rotationMultiply: 18,
              rotationOffset: 55,
            }
          : width < 1280
            ? {
                duration: 200,
                repeatDelay: 8.3,
                rotationMultiply: 15,
                rotationOffset: 55,
              }
            : {
                duration: 300,
                repeatDelay: 10,
                rotationMultiply: 12,
                rotationOffset: 55,
              };

      const ctx = gsap.context(() => {
        const items = innerContainer.querySelectorAll(".mbs-ab-wheel-item");
        items.forEach((image, index) => {
          image.setAttribute("data-index", String(index));
          const angle = index * config.rotationMultiply - config.rotationOffset;
          image.style.transform = `rotate(${angle}deg) translateX(-50%)`;
          image.style.webkitTransform = `rotate(${angle}deg) translateX(-50%)`;
        });

        gsap.set(container, { rotation: 0 });
        gsap.set(innerContainer, { rotation: 0 });

        gsap.to(container, {
          duration: config.duration,
          rotation: -360,
          ease: "none",
          repeat: -1,
        });

        gsap.to(innerContainer, {
          scrollTrigger: {
            trigger: container,
            scrub: true,
            start: "top center",
            end: "bottom bottom",
          },
          rotation: -40,
          ease: "none",
        });

        gsap
          .timeline({
            repeat: -1,
            repeatDelay: config.repeatDelay,
          })
          .call(() => {
            const firstChild = innerContainer.firstElementChild;
            const lastChild = innerContainer.lastElementChild;
            if (!firstChild || !lastChild) return;
            const lastIdx = parseInt(
              lastChild.getAttribute("data-index") || "0",
              10,
            );
            const newIdx = lastIdx + 1;
            firstChild.setAttribute("data-index", String(newIdx));
            const angle =
              newIdx * config.rotationMultiply - config.rotationOffset;
            firstChild.style.transform = `rotate(${angle}deg) translateX(-50%)`;
            firstChild.style.webkitTransform = `rotate(${angle}deg) translateX(-50%)`;
            innerContainer.appendChild(firstChild);
          });
      }, container);

      return () => ctx.revert();
    };

    let cleanup = setupWheel();
    let lastBucket =
      window.innerWidth < 768 ? 0 : window.innerWidth < 1280 ? 1 : 2;

    const onResize = () => {
      const bucket =
        window.innerWidth < 768 ? 0 : window.innerWidth < 1280 ? 1 : 2;
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        cleanup();
        cleanup = setupWheel();
      }
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cleanup();
    };
  }, []);

  useEffect(() => {
    if (modalVideo) {
      window.__lenis?.stop();
    } else if (!window.__loaderActive) {
      window.__lenis?.start();
    }
    return () => {
      if (!window.__loaderActive) {
        window.__lenis?.start();
      }
    };
  }, [modalVideo]);

  const toggleShowreel = () => {
    const vid = showreelRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <div className="mbs-about-page">
      {/* 1. CENTERED HERO + CURVED TILTED PHOTO ARC */}
      <section
        className="mbs-ab-hero"
        style={compactTop ? { paddingTop: 48 } : undefined}
      >
        <div className="mbs-container mbs-ab-hero-head">
          <div className="mbs-pad">
            <div className="mbs-eyebrow">
              <span className="mbs-dot" aria-hidden="true" />
              {aboutHeroContent.label}
            </div>
            <h1 className="mbs-ab-hero-title">
              Good software
              <br />
              makes life better.
            </h1>
          </div>
        </div>

        <div className="mbs-ab-wheel-viewport" aria-label="Firevy team gallery">
          <div
            className="mbs-ab-wheel-container"
            ref={wheelContainerRef}
          >
            <div className="mbs-ab-wheel-inner" ref={wheelInnerRef}>
              {ARC_PHOTOS.map((photo, index) => (
                <div
                  className="mbs-ab-wheel-item"
                  key={`${photo.alt}-${index}`}
                  data-index={index}
                >
                  <div className="mbs-ab-arc-card">
                    <img src={photo.src} alt={photo.alt} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mbs-container">
          <div className="mbs-pad">
            <GooeyButton
              variant="lime"
              onClick={() => {
                const target = document.getElementById("about-story");
                if (target) {
                  if (window.__lenis) {
                    window.__lenis.scrollTo(target);
                  } else {
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
            >
              Learn about us
            </GooeyButton>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL STORY SPLIT + 5 RECOGNITION LAURELS */}
      <section className="mbs-ab-story" id="about-story">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-story-grid">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  About us
                </div>
                <h2 className="mbs-ab-story-h2">
                  {storyContent.titleStart} {storyContent.titleAccent}
                </h2>
              </div>

              <div>
                <p className="mbs-ab-story-lead">{storyContent.lead}</p>
                {storyContent.paragraphs.map((p) => (
                  <p className="mbs-ab-story-copy" key={p.slice(0, 24)}>
                    {p}
                  </p>
                ))}
                <p className="mbs-ab-story-copy">
                  {storyContent.visionText}{" "}
                  <Link to="/company/ceo-message" className="mbs-inline-link">
                    Read our CEO message
                  </Link>{" "}
                  or explore our{" "}
                  <Link to="/company/brochure" className="mbs-inline-link">
                    company profile
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="mbs-laurels-row">
              {LAURELS.map((item) => (
                <div className="mbs-laurel-item" key={item.title}>
                  <Award size={20} strokeWidth={1.6} />
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FULL-WIDTH SHOWREEL VIDEO CARD */}
      <section className="mbs-ab-video-band">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-video-frame">
              <video
                ref={showreelRef}
                src={showreelVideo}
                preload="auto"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="mbs-ab-video-cutout">
                <InvertedCorner position="tl" className="mbs-cutout-tl-corner" />
                <InvertedCorner position="tl" className="mbs-cutout-tr-corner" />
                <GooeyButton
                  variant="lime"
                  icon={paused ? "play" : "arrow"}
                  onClick={toggleShowreel}
                >
                  {paused ? "Play reel" : "Pause reel"}
                </GooeyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR TEAM — STAGGERED HORIZONTAL PORTRAIT CARDS */}
      <section className="mbs-ab-team-section">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-centered-head">
              <div className="mbs-eyebrow">
                <span className="mbs-dot" aria-hidden="true" />
                Our Team
              </div>
              <h2>Multiple personalities, No egos.</h2>
            </div>

            <div className="mbs-ab-team-track">
              {teamMembers.map((member, index) => (
                <TeamPortraitCard
                  key={member.id}
                  member={member}
                  staggered={index % 2 === 1}
                />
              ))}

              <Link to="/company/careers" className="mbs-team-join-card">
                <div>
                  <div className="mbs-eyebrow" style={{ color: "#010202" }}>
                    <span className="mbs-dot" aria-hidden="true" />
                    You?
                  </div>
                  <h3>Want to work at Firevy?</h3>
                </div>
                <span className="mbs-link">
                  View open roles <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="mbs-ab-center-cta">
              <GooeyButton to="/company/our-team" variant="lime">
                Meet the whole Team
              </GooeyButton>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-COLUMN STATS ROW */}
      <section className="mbs-ab-stats">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-stats-grid">
              {STATS_FOUR.map((stat) => (
                <div className="mbs-ab-stat-card" key={stat.label}>
                  <span className="mbs-ab-stat-label">{stat.label}</span>
                  <strong className="mbs-ab-stat-num">{stat.value}</strong>
                  <p className="mbs-ab-stat-desc">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. DARK ROUNDED CLIENT SHOWCASE BAND */}
      <section>
        <div className="mbs-container">
          <div className="mbs-ab-dark-band">
            <div className="mbs-ab-dark-cutout">
              <div className="mbs-eyebrow">
                <span className="mbs-dot" aria-hidden="true" />
                Trusted Globally
              </div>
              <InvertedCorner
                position="tl"
                className="mbs-footer-social-corner-r"
              />
              <InvertedCorner
                position="tl"
                className="mbs-footer-social-corner-b"
              />
            </div>

            <div className="mbs-container">
              <div className="mbs-pad">
                <div className="mbs-ab-dark-head">
                  <h2>
                    We work with start-up businesses through to global
                    organisations.
                  </h2>
                  <div>
                    <GooeyButton to="/contact" variant="lime">
                      Get in touch today
                    </GooeyButton>
                  </div>
                </div>
              </div>
            </div>

            <div className="mbs-client-cards-marquee">
              <div className="mbs-client-cards-track">
                {[0, 1].map((dup) =>
                  CLIENT_TILES.map((name) => (
                    <div key={`r1-${dup}-${name}`} className="mbs-client-tile">
                      {name}
                    </div>
                  ))
                )}
              </div>
              <div className="mbs-client-cards-track is-reverse">
                {[0, 1].map((dup) =>
                  [...CLIENT_TILES].reverse().map((name) => (
                    <div key={`r2-${dup}-${name}`} className="mbs-client-tile">
                      {name}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BEHIND THE SCENES VIDEO + REVIEWS + CULTURE SPLIT */}
      <section className="mbs-ab-reviews">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div
              className="mbs-testimonial-card"
              style={{ marginBottom: 72 }}
              data-cursor="play"
              role="button"
              tabIndex={0}
              onClick={() => setModalVideo(workBrandVideo)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setModalVideo(workBrandVideo);
                }
              }}
            >
              <video
                className="mbs-testimonial-video"
                src={workBrandVideo}
                poster={cultureImg}
                preload="auto"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="mbs-testimonial-scrim" aria-hidden="true" />

              <div className="mbs-testimonial-quote-wrap">
                <div className="mbs-testimonial-goo-wrap">
                  <InvertedCorner
                    position="tl"
                    className="mbs-hero-top-corner-r"
                  />
                  <div className="mbs-testimonial-goo">
                    <span className="mbs-testimonial-line">
                      Behind the scenes
                    </span>
                    <span className="mbs-testimonial-line">
                      at Firevy.Co Studio
                    </span>
                  </div>
                </div>
                <div
                  className="mbs-testimonial-author-cutout"
                  onClick={(e) => e.stopPropagation()}
                >
                  <GooeyButton
                    variant="lime"
                    icon="play"
                    onClick={() => setModalVideo(workBrandVideo)}
                  >
                    Watch now
                  </GooeyButton>
                  <InvertedCorner
                    position="tl"
                    className="mbs-hero-cta-corner-r"
                  />
                  <InvertedCorner
                    position="tl"
                    className="mbs-hero-cta-corner-b"
                  />
                </div>
              </div>

              <button
                type="button"
                className="mbs-testimonial-play-btn"
                aria-label="Play behind the scenes video"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalVideo(workBrandVideo);
                }}
              >
                <Play size={20} fill="currentColor" />
              </button>
            </div>

            <div className="mbs-ab-reviews-head">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Client Voices
                </div>
                <h2>People love us, and we love them</h2>
              </div>
              <GooeyButton to="/company/testimonials" variant="lime">
                All testimonials
              </GooeyButton>
            </div>

            <div className="mbs-ab-reviews-grid">
              {testimonials.slice(0, 3).map((item) => (
                <article className="mbs-ab-review-card" key={item.id}>
                  <span className="mbs-tag-pill">{item.projectTag}</span>
                  <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                  <div>
                    <strong>{item.author}</strong>
                    <div style={{ fontSize: 13, color: "var(--mbs-muted)" }}>
                      {item.role}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mbs-ab-culture-split" style={{ marginTop: 72 }}>
              <div className="mbs-ab-culture-photo">
                <img src={cultureImg} alt="Firevy studio culture" />
              </div>

              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Our Culture
                </div>
                <h2 className="mbs-ab-story-h2" style={{ marginBottom: 18 }}>
                  A studio built on honesty, mentorship and ownership.
                </h2>
                <p className="mbs-ab-story-copy">
                  &ldquo;{ourTeamPageData.firevianQuote.quote}&rdquo;
                </p>
                <p
                  className="mbs-ab-story-copy"
                  style={{ color: "var(--mbs-ink)", fontWeight: 400 }}
                >
                  — {ourTeamPageData.firevianQuote.name},{" "}
                  {ourTeamPageData.firevianQuote.role}
                </p>
                <div style={{ marginTop: 24 }}>
                  <GooeyButton to="/company/events-activities" variant="lime">
                    Learn about our culture
                  </GooeyButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 & 9. BLOG CAROUSEL + AI COLLAGE */}
      <BlogAndAiBand />

      {modalVideo && (
        <div
          className="mbs-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Firevy studio video"
          data-lenis-prevent
          onClick={() => setModalVideo(null)}
        >
          <div
            className="mbs-video-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="mbs-video-modal-close"
              onClick={() => setModalVideo(null)}
              aria-label="Close video"
            >
              <X size={20} />
            </button>
            <video src={modalVideo} controls autoPlay playsInline />
          </div>
        </div>
      )}
    </div>
  );
}
