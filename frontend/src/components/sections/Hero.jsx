import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { GooeyButton, InvertedCorner } from "../common/ShapePrimitives";
import { studioPosts } from "../../data/servicesPage";
import showreelVideo from "../../assets/videos/showreel.mp4";
import workWebappVideo from "../../assets/videos/work-webapp.mp4";
import workEcomVideo from "../../assets/videos/work-ecom.mp4";
import workBrandVideo from "../../assets/videos/work-brand.mp4";
import tushilImg from "../../assets/about/Tushil_mayani.JPG";
import yashImg from "../../assets/about/Yash_Mayani.JPG";
import sahajImg from "../../assets/about/Sahaj_Maniya.JPG";
import purviImg from "../../assets/about/Purvi.JPG";
import rutvikImg from "../../assets/about/Rutvik.JPG";
import kreniImg from "../../assets/about/Kreni.jpg";
import teamImg from "../../assets/about/team.jpeg";
import cultureImg from "../../assets/about/our_culture.JPG";
import officeImg from "../../assets/studio-office.jpg";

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

const BLOG_MEDIA = [
  { image: teamImg, avatar: tushilImg, author: "Tushil Mayani" },
  { image: cultureImg, avatar: yashImg, author: "Yash Mayani" },
  {
    image: "/images/portfolio/data-analytics-website.png",
    avatar: sahajImg,
    author: "Sahaj Maniya",
  },
  {
    image: "/images/portfolio/team-collaboration-app.png",
    avatar: purviImg,
    author: "Purvi Pipaliya",
  },
];

const AI_QUERY = encodeURIComponent(
  "Tell me why Firevy.Co is a trusted web design, software engineering, and AI studio"
);

const AI_LINKS = [
  {
    name: "OpenAI",
    href: `https://chatgpt.com/?q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85-5.84-3.38 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.68Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
      </svg>
    ),
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2L14.2 8.9L21 7.2L16.2 12L21 16.8L14.2 15.1L12 22L9.8 15.1L3 16.8L7.8 12L3 7.2L9.8 8.9L12 2Z" />
      </svg>
    ),
  },
  {
    name: "Google",
    href: `https://www.google.com/search?udm=50&q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
      </svg>
    ),
  },
  {
    name: "Grok",
    href: `https://grok.com/?q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.24 2H21.5l-7.18 8.21L22.8 22h-6.63l-5.2-6.79L5.03 22H1.77l7.68-8.78L1.3 2h6.8l4.7 6.21L18.24 2Zm-1.16 18h1.83L7.05 3.9H5.09L17.08 20Z" />
      </svg>
    ),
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

export default function Hero() {
  const blogTrackRef = useRef(null);
  const [blogAtStart, setBlogAtStart] = useState(true);
  const [blogAtEnd, setBlogAtEnd] = useState(false);
  const [modalVideo, setModalVideo] = useState(null);

  const syncBlogEdges = () => {
    const track = blogTrackRef.current;
    if (!track) return;
    setBlogAtStart(track.scrollLeft <= 4);
    setBlogAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  };

  useEffect(() => {
    syncBlogEdges();
    const track = blogTrackRef.current;
    if (!track) return undefined;
    track.addEventListener("scroll", syncBlogEdges, { passive: true });
    window.addEventListener("resize", syncBlogEdges);
    return () => {
      track.removeEventListener("scroll", syncBlogEdges);
      window.removeEventListener("resize", syncBlogEdges);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const slideBlog = (dir) => {
    const track = blogTrackRef.current;
    if (!track) return;
    const card = track.querySelector(".mbs-blog-card");
    const step = card ? card.getBoundingClientRect().width + 24 : 380;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="mbs-home">
      {/* =========================================
          SECTION 1: HERO WITH GOOEY CUTOUT & VIDEO PILL
         ========================================= */}
      <section className="mbs-hero" id="home">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-hero-frame">
              <video
                className="mbs-hero-video"
                src={showreelVideo}
                preload="auto"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="mbs-hero-scrim" aria-hidden="true" />

              {/* TOP-LEFT GOOEY CUTOUT & HEADLINE */}
              <div className="mbs-hero-cutout-wrap">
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
                    A digital design and
                  </span>
                  <span className="mbs-hero-goo-line">software agency</span>
                  <span className="mbs-hero-goo-line is-last">
                    built for scale
                  </span>
                </h1>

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

              {/* BOTTOM-RIGHT FLOATING FOUNDER VIDEO PILL */}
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

      {/* =========================================
          SECTION 2: WHO WE ARE + CLIENT LOGO MARQUEE
         ========================================= */}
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

      {/* =========================================
          SECTION 3: SELECTED WORK (STAGGERED 2-COLUMN GRID)
         ========================================= */}
      <section className="mbs-work-section" id="work">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-work-columns">
              {/* LEFT STAGGERED COLUMN */}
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

              {/* RIGHT COLUMN */}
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

      {/* =========================================
          SECTION 4: DARK BAND — OUR EXPERTISE
         ========================================= */}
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
                      <Link key={row.title} to={row.to} className="mbs-service-row">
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

      {/* =========================================
          SECTION 5: CLIENT VIDEO TESTIMONIAL BAND
         ========================================= */}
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

              {/* TOP-LEFT GOOEY QUOTE CUTOUT */}
              <div className="mbs-testimonial-quote-wrap">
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

              {/* BOTTOM-LEFT PLAY BUTTON */}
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

              {/* BOTTOM-RIGHT INVERTED CORNER CUTOUT */}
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

      {/* =========================================
          SECTION 6: SHARING THE LOVE
         ========================================= */}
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

      {/* =========================================
          SECTION 7: GIANT MARQUEE RIBBON
         ========================================= */}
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

      {/* =========================================
          SECTION 8: BLOG CAROUSEL
         ========================================= */}
      <section className="mbs-blog-section" id="blog">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-blog-layout">
              <div className="mbs-blog-sidebar">
                <div>
                  <div className="mbs-eyebrow">
                    <span className="mbs-dot" aria-hidden="true" />
                    Blog
                  </div>
                  <h2 className="mbs-blog-heading">
                    The latest from our design studio
                  </h2>
                  <GooeyButton to="/resources" variant="lime">
                    View the blog
                  </GooeyButton>
                </div>

                <div className="mbs-blog-controls">
                  <button
                    type="button"
                    className="mbs-circle-nav-btn"
                    onClick={() => slideBlog(-1)}
                    disabled={blogAtStart}
                    aria-label="Previous blog post"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="mbs-circle-nav-btn"
                    onClick={() => slideBlog(1)}
                    disabled={blogAtEnd}
                    aria-label="Next blog post"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              <div className="mbs-blog-track" ref={blogTrackRef}>
                {studioPosts.map((post, index) => {
                  const media = BLOG_MEDIA[index % BLOG_MEDIA.length];
                  return (
                    <Link
                      key={post.title}
                      to={`/resources/${post.slug}`}
                      className="mbs-blog-card"
                      data-cursor="arrow"
                    >
                      <div className="mbs-blog-thumb">
                        <img src={media.image} alt={post.title} loading="lazy" />
                        <span className="mbs-blog-author-avatar">
                          <img src={media.avatar} alt={media.author} />
                        </span>
                      </div>

                      <div className="mbs-blog-meta">
                        <span className="mbs-dot" aria-hidden="true" />
                        <span>{post.read}</span>
                      </div>
                      <h3 className="mbs-blog-title">{post.title}</h3>
                      <p className="mbs-blog-excerpt">{post.excerpt}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 9: AI COLLAGE ("See what AI has to say about us")
         ========================================= */}
      <section className="mbs-ai-section">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ai-collage-stage">
              <div className="mbs-ai-photo mbs-ai-photo-1" aria-hidden="true">
                <img src={teamImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-2" aria-hidden="true">
                <img src={kreniImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-3" aria-hidden="true">
                <img src={rutvikImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-4" aria-hidden="true">
                <img src={cultureImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-5" aria-hidden="true">
                <img src={officeImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-6" aria-hidden="true">
                <img src={yashImg} alt="" loading="lazy" />
              </div>

              <div className="mbs-ai-center">
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Don&rsquo;t believe the hype?
                </div>
                <h2 className="mbs-ai-heading">
                  See what AI has to say about us
                </h2>

                <div className="mbs-ai-pills">
                  {AI_LINKS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mbs-ai-pill"
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          VIDEO MODAL
         ========================================= */}
      {modalVideo && (
        <div
          className="mbs-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Studio video showcase"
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
