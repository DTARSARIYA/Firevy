import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Play, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { GooeyButton, InvertedCorner } from "../common/ShapePrimitives";
import BlogAndAiBand from "./BlogAndAiBand";
import desktopHeroVideo from "../../assets/videos/video_desktop_16x9_1920x1080.mp4";
import laptopHeroVideo from "../../assets/videos/video_laptop_16x9_1280x720.mp4";
import mobilePortraitHeroVideo from "../../assets/videos/video_mobile_9x16_1080x1920.mp4";
import mobileLiteHeroVideo from "../../assets/videos/video_mobile_lite_9x16_720x1280.mp4";
import mobileFourFiveHeroVideo from "../../assets/videos/video_mobile_4x5_1080x1350.mp4";
import squareHeroVideo from "../../assets/videos/video_square_1x1_1080x1080.mp4";
import tabletHeroVideo from "../../assets/videos/video_tablet_4x3_1440x1080.mp4";
import showreelVideo from "../../assets/videos/showreel.mp4";
import workWebappVideo from "../../assets/videos/work-webapp.mp4";
import workEcomVideo from "../../assets/videos/work-ecom.mp4";
import workBrandVideo from "../../assets/videos/work-brand.mp4";
import tushilImg from "../../assets/about/Tushil_mayani.JPG";
import sahajImg from "../../assets/about/Sahaj_Maniya.JPG";
import cultureImg from "../../assets/about/our_culture.JPG";

function getHeroPromoVideo() {
  if (window.matchMedia("(max-width: 375px)").matches) {
    return mobileLiteHeroVideo;
  }
  if (window.matchMedia("(max-width: 479px)").matches) {
    return mobilePortraitHeroVideo;
  }
  if (window.matchMedia("(max-width: 767px)").matches) {
    return mobileFourFiveHeroVideo;
  }
  if (
    window.matchMedia(
      "(min-width: 768px) and (max-width: 1023px) and (orientation: landscape)"
    ).matches
  ) {
    return tabletHeroVideo;
  }
  if (window.matchMedia("(min-width: 768px) and (max-width: 1023px)").matches) {
    return squareHeroVideo;
  }
  if (window.matchMedia("(max-width: 1439px)").matches) {
    return laptopHeroVideo;
  }
  return desktopHeroVideo;
}

const CLIENT_LOGOS = [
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

const LEFT_PROJECTS = [
  {
    slug: "nexaflow-enterprise-erp-portal",
    to: "/portfolio/enterprise-software/nexaflow-enterprise-erp-portal",
    year: "2026",
    client: "NexaFlow Systems",
    title: "Unified ERP & operations portal for multi-region teams",
    tags: ["Enterprise", "Website", "UX"],
    video: workWebappVideo,
  },
  {
    slug: "vantage-ai-ticket-triage-automation",
    to: "/portfolio/ai-data/vantage-ai-ticket-triage-automation",
    year: "2026",
    client: "Vantage Data Desk",
    title: "AI-assisted IT ticket triage & compliance reporting",
    tags: ["AI & Data", "Platform", "Cloud"],
    video: workBrandVideo,
  },
];

const RIGHT_PROJECTS = [
  {
    slug: "medpulse-patient-clinician-suite",
    to: "/portfolio/web-mobile/medpulse-patient-clinician-suite",
    year: "2025",
    client: "MedPulse Health IT",
    title: "Cross-platform patient & clinician scheduling suite",
    tags: ["Web & Mobile", "Healthcare", "UX"],
    video: workEcomVideo,
  },
  {
    slug: "cargolink-cloud-devops-migration",
    to: "/portfolio/cloud-devops/cargolink-cloud-devops-migration",
    year: "2025",
    client: "CargoLink Logistics",
    title: "Zero-downtime AWS migration & automated CI/CD",
    tags: ["Cloud", "DevOps"],
    image: "/images/portfolio/data-analytics-website.png",
  },
];

const EXPERTISE_ROWS = [
  {
    title: "Brand Identity",
    to: "/services/brand-identity",
    image: "/images/portfolio/career-counseling-portal.png",
  },
  {
    title: "Websites",
    to: "/services/web-mobile-apps",
    image: "/images/portfolio/health-mobile-app.png",
  },
  {
    title: "Software",
    to: "/services/custom-software",
    image: "/images/portfolio/hrms-app-services.png",
  },
  {
    title: "Cloud & DevOps",
    to: "/services/cloud-devops",
    image: "/images/portfolio/sharepoint-power-platform.png",
  },
  {
    title: "AI & Automation",
    to: "/services/product-ux-design",
    image: "/images/portfolio/data-analytics-website.png",
  },
];

function GoogleBadgeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.74 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-8.97z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

function ProjectCard({ project }) {
  return (
    <Link to={project.to} className="mbs-project-card" data-cursor="arrow">
      <div className="mbs-project-media">
        {project.video ? (
          <video
            src={project.video}
            preload="auto"
            autoPlay
            loop
            muted
            playsInline
          />
        ) : (
          <img src={project.image} alt={project.title} loading="lazy" />
        )}

        <div className="mbs-project-drawer">
          <InvertedCorner position="tl" className="mbs-drawer-corner-l" />
          <InvertedCorner position="tl" className="mbs-drawer-corner-b" />
          {project.tags.map((tag) => (
            <span key={tag} className="mbs-tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mbs-project-meta">
        <span>{project.year}</span>
        <span className="mbs-dot" aria-hidden="true" />
        <span>{project.client}</span>
      </div>
      <h3 className="mbs-project-title">{project.title}</h3>
    </Link>
  );
}

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Hero() {
  const pageRef = useRef(null);
  const heroVideoRef = useRef(null);
  const [heroPromoVideo, setHeroPromoVideo] = useState(getHeroPromoVideo);
  const [modalVideo, setModalVideo] = useState(null);

  useEffect(() => {
    const updateHeroPromoVideo = () => {
      setHeroPromoVideo(getHeroPromoVideo());
    };

    window.addEventListener("resize", updateHeroPromoVideo);
    window.addEventListener("orientationchange", updateHeroPromoVideo);
    return () => {
      window.removeEventListener("resize", updateHeroPromoVideo);
      window.removeEventListener("orientationchange", updateHeroPromoVideo);
    };
  }, []);

  useLayoutEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let cancelled = false;
    let played = false;
    let listening = false;
    let startHeroReveal = null;
    const splits = [];
    let scrollCtx;

    const setupScrollAnimations = () => {
      if (cancelled || !pageRef.current || scrollCtx) return;
      const runScrollCtx = () => {
        if (cancelled || !pageRef.current || scrollCtx) return;
        scrollCtx = gsap.context(() => {
          const headings = gsap.utils.toArray(
            ".mbs-manifesto-text, .mbs-work-heading, .mbs-expertise-heading, .mbs-love-heading, .mbs-blog-heading, .mbs-ai-heading",
            pageEl
          );
          headings.forEach((el) => {
            const lineSplit = SplitText.create(el, {
              type: "lines,words",
              mask: "lines",
              wordsClass: "mbs-split-word",
            });
            splits.push(lineSplit);
            gsap.from(lineSplit.lines, {
              yPercent: 110,
              opacity: 0,
              duration: 0.85,
              ease: "power4.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            });
          });

          const workCards = gsap.utils.toArray(
            ".mbs-work-section .mbs-project-card",
            pageEl
          );
          if (workCards.length) {
            gsap.from(workCards, {
              y: 36,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.12,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".mbs-work-columns",
                start: "top 84%",
                once: true,
              },
            });
          }

          const serviceRows = gsap.utils.toArray(".mbs-service-row", pageEl);
          if (serviceRows.length) {
            gsap.from(serviceRows, {
              y: 26,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.08,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".mbs-service-rows",
                start: "top 86%",
                once: true,
              },
            });
          }
        }, pageEl);
        ScrollTrigger.refresh();
      };

      if (document.fonts?.ready) {
        document.fonts.ready.then(runScrollCtx);
      } else {
        runScrollCtx();
      }
    };

    const heroCtx = gsap.context(() => {
      const video = heroVideoRef.current;
      const videoScrim = pageEl.querySelector(".mbs-hero-scrim");
      const eyebrow = pageEl.querySelector(".mbs-hero-eyebrow-abs");
      const lineTexts = gsap.utils.toArray(".mbs-hero-line-inner", pageEl);
      const ctas = gsap.utils.toArray(
        ".mbs-hero-cta-box .mbs-goo-btn, .mbs-hero-cta-box .mbs-hero-team-link",
        pageEl
      );
      const founderPill = pageEl.querySelector(".mbs-hero .mbs-founder-pill");

      const heroTl = gsap.timeline({
        paused: true,
        defaults: { ease: "expo.out" },
        onComplete: () => {
          gsap.set(
            [video, videoScrim, eyebrow, ...ctas, founderPill].filter(Boolean),
            {
              clearProps: "transform,opacity,clipPath",
            }
          );
        },
      });

      if (video) {
        heroTl.fromTo(
          video,
          {
            clipPath: "inset(100% 0% 0% 0%)",
            scale: 1.08,
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
          },
          0
        );
      }
      if (videoScrim) {
        heroTl.fromTo(
          videoScrim,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: "power2.out" },
          0.1
        );
      }
      if (eyebrow) {
        heroTl.from(
          eyebrow,
          { y: 16, opacity: 0, duration: 0.55, ease: "power3.out" },
          0.08
        );
      }
      if (lineTexts.length) {
        const headlineSplit = SplitText.create(lineTexts, {
          type: "words,chars",
          wordsClass: "mbs-split-word",
        });
        splits.push(headlineSplit);
        heroTl.from(
          headlineSplit.chars,
          {
            yPercent: 115,
            rotateZ: 2.5,
            opacity: 0,
            duration: 0.9,
            stagger: { each: 0.015, from: "start" },
          },
          0.14
        );
      }
      if (ctas.length) {
        heroTl.from(
          ctas,
          { y: 18, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" },
          0.42
        );
      }
      if (founderPill) {
        heroTl.from(
          founderPill,
          { y: 22, scale: 0.92, opacity: 0, duration: 0.65, ease: "back.out(1.4)" },
          0.56
        );
      }

      startHeroReveal = () => {
        if (played) return;
        played = true;
        if (video) {
          try {
            video.currentTime = 0;
            video.play()?.catch(() => {});
          } catch {
            // Ignore autoplay restriction
          }
        }
        heroTl.play();
        setupScrollAnimations();
      };

      if (window.__loaderDone || !window.__loaderActive) {
        startHeroReveal();
      } else {
        if (video) {
          video.pause();
        }
        heroTl.pause(0);
        listening = true;
        window.addEventListener("firevy:loader-complete", startHeroReveal, {
          once: true,
        });
      }
    }, pageEl);

    return () => {
      cancelled = true;
      if (listening && startHeroReveal) {
        window.removeEventListener("firevy:loader-complete", startHeroReveal);
      }
      splits.forEach((s) => s.revert());
      scrollCtx?.revert();
      heroCtx.revert();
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

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="mbs-home" ref={pageRef}>
      {/* SECTION 1: HERO WITH GOOEY CUTOUT & VIDEO PILL */}
      <section className="mbs-hero" id="home">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-hero-frame">
              <video
                ref={heroVideoRef}
                className="mbs-hero-video"
                src={heroPromoVideo}
                preload="auto"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="mbs-hero-scrim" aria-hidden="true" />

              <div className="mbs-hero-cutout-wrap">
                <div className="mbs-hero-h1-wrap">
                  <InvertedCorner
                    position="tl"
                    className="mbs-hero-top-corner-r"
                  />

                  <div className="mbs-eyebrow mbs-hero-eyebrow-abs">
                    <span className="mbs-dot" aria-hidden="true" />
                    Hiya, we&rsquo;re Firevy 👋
                  </div>

                  <h1 className="mbs-hero-goo-title">
                    <span className="mbs-hero-goo-line is-first">
                      <span className="mbs-hero-line-mask">
                        <span className="mbs-hero-line-inner">
                          A digital design and
                        </span>
                      </span>
                    </span>
                    <span className="mbs-hero-goo-line">
                      <span className="mbs-hero-line-mask">
                        <span className="mbs-hero-line-inner">
                          software agency
                        </span>
                      </span>
                    </span>
                    <span className="mbs-hero-goo-line is-last">
                      <span className="mbs-hero-line-mask">
                        <span className="mbs-hero-line-inner">
                          built for scale
                        </span>
                      </span>
                    </span>
                  </h1>
                </div>

                <div className="mbs-hero-cta-box">
                  <GooeyButton to="/portfolio" variant="dark">
                    View our work
                  </GooeyButton>
                  <Link
                    to="/company/our-team"
                    className="mbs-link mbs-hero-team-link"
                  >
                    Meet the team <ArrowUpRight size={14} />
                  </Link>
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
                className="mbs-founder-pill"
                onClick={() => setModalVideo(showreelVideo)}
                aria-label="Hear from Tushil, Co-Founder of Firevy"
              >
                <span className="mbs-founder-avatar">
                  <img src={tushilImg} alt="Tushil Mayani" />
                  <span className="mbs-founder-play-icon" aria-hidden="true">
                    <Play size={16} fill="currentColor" />
                  </span>
                </span>
                <span className="mbs-founder-copy">
                  <strong>Hear from Tushil</strong>
                  <span>Co-Founder of Firevy</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHO WE ARE + CLIENT LOGO MARQUEE */}
      <section className="mbs-about-section" id="who-we-are">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-about-split">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Who are we?
                </div>
              </div>

              <div>
                <h2 className="mbs-manifesto-text">
                  An independent{" "}
                  <Link
                    to="/services/product-ux-design"
                    className="mbs-inline-link"
                  >
                    web design
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/services/custom-software"
                    className="mbs-inline-link"
                  >
                    software studio
                  </Link>{" "}
                  established in 2002 who care, build relationships, have industry
                  experience, and win awards.
                </h2>

                <div className="mbs-about-actions">
                  <GooeyButton to="/about" variant="lime">
                    About Firevy
                  </GooeyButton>
                  <Link to="/company/our-team" className="mbs-link">
                    Meet the Team <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mbs-logo-marquee" aria-label="Client and technology partners">
          <div className="mbs-logo-track">
            {[0, 1].map((dup) => (
              <div
                className="mbs-logo-group"
                key={dup}
                aria-hidden={dup === 1}
              >
                {CLIENT_LOGOS.map((logo) => (
                  <span key={`${dup}-${logo}`} className="mbs-logo-wordmark">
                    {logo}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SELECTED WORK (STAGGERED 2-COLUMN GRID) */}
      <section className="mbs-work-section" id="work">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-work-columns">
              <div className="mbs-work-col-left">
                {LEFT_PROJECTS.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}

                <div className="mbs-work-callout">
                  <h3>Like what you see?</h3>
                  <GooeyButton to="/contact" variant="lime">
                    Contact us
                  </GooeyButton>
                  <Link to="/company/testimonials" className="mbs-google-badge">
                    <GoogleBadgeIcon />
                    <strong>5.0</strong>
                    <span className="mbs-google-stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                    <span>from 69 reviews</span>
                  </Link>
                </div>
              </div>

              <div className="mbs-work-col-right">
                <div className="mbs-work-heading-wrap">
                  <div className="mbs-eyebrow">
                    <span className="mbs-dot" aria-hidden="true" />
                    Our Work
                  </div>
                  <h2 className="mbs-work-heading">
                    Take a look at our projects
                  </h2>
                </div>

                {RIGHT_PROJECTS.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: DARK BAND — OUR EXPERTISE */}
      <section className="mbs-expertise-wrap" id="services">
        <div className="mbs-container">
          <div className="mbs-expertise-band">
            <div className="mbs-container">
              <div className="mbs-pad">
                <div className="mbs-expertise-top">
                  <div>
                    <div className="mbs-eyebrow is-light">
                      <span className="mbs-dot" aria-hidden="true" />
                      Our Expertise
                    </div>
                  </div>

                  <div className="mbs-expertise-top-right">
                    <h2 className="mbs-expertise-heading">
                      How we take your business to the next level
                    </h2>

                    <div className="mbs-expertise-copy">
                      <p>
                        We&rsquo;re a digital design and engineering studio with
                        range—pairing thoughtful product craft with ISO 27001
                        software architecture built to scale.
                      </p>
                      <GooeyButton to="/services" variant="lime">
                        See all services
                      </GooeyButton>
                    </div>
                  </div>
                </div>

                <div className="mbs-expertise-body">
                  <div className="mbs-expertise-sticky-col">
                    <button
                      type="button"
                      className="mbs-founder-pill mbs-sticky-founder-pill"
                      onClick={() => setModalVideo(showreelVideo)}
                    >
                      <span className="mbs-founder-avatar">
                        <img src={tushilImg} alt="Tushil Mayani" />
                        <span className="mbs-founder-play-icon" aria-hidden="true">
                          <Play size={16} fill="currentColor" />
                        </span>
                      </span>
                      <span className="mbs-founder-copy">
                        <strong>Hear from Tushil</strong>
                        <span>Co-founder of Firevy</span>
                      </span>
                    </button>
                  </div>

                  <div className="mbs-service-rows">
  {EXPERTISE_ROWS.map((row) => (
    <Link
      key={row.title}
      to={row.to}
      className="mbs-service-row"
      data-cursor="yellow"
    >
      <div className="mbs-service-row-left">
        <div className="mbs-service-thumb" aria-hidden="true">
          <img src={row.image} alt="" loading="lazy" />
        </div>

        <span className="mbs-service-title">{row.title}</span>
      </div>

      <span className="mbs-service-arrow" aria-hidden="true">
        <ArrowUpRight size={20} />
      </span>
    </Link>
  ))}
</div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CLIENT VIDEO TESTIMONIAL BAND */}
      <section className="mbs-testimonial-band">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div
              className="mbs-testimonial-card"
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
                      &ldquo; Firevy created
                    </span>
                    <span className="mbs-testimonial-line">
                      something better than I ever
                    </span>
                    <span className="mbs-testimonial-line">
                      could have imagined
                    </span>
                  </div>
                </div>

                <div className="mbs-testimonial-author-cutout">
                  <img src={sahajImg} alt="David Randjelovic" />
                  <div>
                    <strong>David Randjelovic</strong>
                    <span>Enterprise Partner, Phuket</span>
                  </div>
                  <InvertedCorner
                    position="tl"
                    className="mbs-hero-cta-corner-b"
                  />
                </div>
              </div>

              <button
                type="button"
                className="mbs-testimonial-play-btn"
                aria-label="Play client testimonial video"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalVideo(workBrandVideo);
                }}
              >
                <Play size={20} fill="currentColor" />
              </button>

              <div
                className="mbs-testimonial-bottom-cutout"
                onClick={(e) => e.stopPropagation()}
              >
                <InvertedCorner position="tl" className="mbs-cutout-tl-corner" />
                <InvertedCorner position="tl" className="mbs-cutout-tr-corner" />
                <GooeyButton
                  variant="lime"
                  icon="play"
                  onClick={() => setModalVideo(workBrandVideo)}
                >
                  Play video
                </GooeyButton>
                <GooeyButton to="/company/testimonials" variant="dark">
                  View more testimonials
                </GooeyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SHARING THE LOVE */}
      <section className="mbs-love-section" id="sharing-the-love">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-love-grid">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Sharing the love
                </div>
                <h2 className="mbs-love-heading">
                  A web design &amp; software studio that cares about you and
                  your brand, no matter the size or what industry your business
                  is in.
                </h2>
              </div>

              <div className="mbs-love-copy">
                <p>
                  Born in 2002, Firevy is an ISO 27001 certified digital
                  engineering studio specialising in{" "}
                  <Link
                    to="/services/product-ux-design"
                    className="mbs-inline-link"
                  >
                    Web Design
                  </Link>
                  ,{" "}
                  <Link
                    to="/services/brand-identity"
                    className="mbs-inline-link"
                  >
                    Branding
                  </Link>
                  ,{" "}
                  <Link
                    to="/services/custom-software"
                    className="mbs-inline-link"
                  >
                    Custom Software
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/services/cloud-devops"
                    className="mbs-inline-link"
                  >
                    Cloud &amp; DevOps
                  </Link>
                  .
                </p>
                <p>
                  With 2800+ clients worldwide across SaaS, healthcare, fintech,
                  and logistics, our senior designers and engineers work directly
                  with your team—from initial discovery workshops through
                  production scale.
                </p>
                <p>
                  If you&rsquo;d like to build something thoughtful together,{" "}
                  <Link to="/contact" className="mbs-inline-link">
                    get in touch
                  </Link>{" "}
                  and let&rsquo;s map out your next release.
                </p>

                <div className="mbs-love-actions">
                  <GooeyButton to="/about" variant="lime">
                    About Firevy
                  </GooeyButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: GIANT MARQUEE RIBBON */}
      <Link
        to="/contact"
        className="mbs-giant-marquee"
        data-cursor="arrow"
        aria-label="Let's work together"
      >
        <div className="mbs-giant-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="mbs-giant-group"
              aria-hidden={dup === 1}
            >
              <span className="mbs-giant-text">Let&rsquo;s work together.</span>
              <span className="mbs-giant-text">Let&rsquo;s work together.</span>
              <span className="mbs-giant-text">Let&rsquo;s work together.</span>
            </div>
          ))}
        </div>
      </Link>

      {/* SECTIONS 8 & 9: BLOG CAROUSEL + AI COLLAGE */}
      <BlogAndAiBand />

      {/* VIDEO MODAL */}
      {modalVideo && (
        <div
          className="mbs-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Studio video showcase"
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
