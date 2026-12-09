import React, { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, Printer } from "lucide-react";
import { GooeyButton, InvertedCorner } from "../components/common/ShapePrimitives";
import TeamPortraitCard from "../components/common/TeamPortraitCard";
import AboutPage from "./AboutPage";
import {
  aboutSubNav,
  brochureData,
  ceoMessageData,
  eventsActivitiesData,
  ourTeamPageData,
  teamMembers,
  testimonials,
} from "../data/aboutData";
import teamImg from "../assets/about/team.jpeg";
import cultureImg from "../assets/about/our_culture.JPG";
import officeImg from "../assets/studio-office.jpg";
import tushilImg from "../assets/about/Tushil_mayani.JPG";
import yashImg from "../assets/about/Yash_Mayani.JPG";
import sahajImg from "../assets/about/Sahaj_Maniya.JPG";
import purviImg from "../assets/about/Purvi.JPG";
import kreniImg from "../assets/about/Kreni.jpg";
import rutvikImg from "../assets/about/Rutvik.JPG";
import "../styles/MadeByShapeAbout.css";

const TESTI_VISUALS = [
  { bg: teamImg, avatar: tushilImg },
  { bg: cultureImg, avatar: yashImg },
  { bg: officeImg, avatar: sahajImg },
  { bg: "/images/portfolio/data-analytics-website.png", avatar: purviImg },
  { bg: "/images/portfolio/team-collaboration-app.png", avatar: rutvikImg },
];

function SubPageNav({ activeSlug }) {
  return (
    <div className="mbs-subnav-wrap">
      <div className="mbs-container">
        <div className="mbs-pad">
          <div className="mbs-subnav-row">
            <Link to="/about" className="mbs-link">
              <ArrowLeft size={15} /> Back to About
            </Link>

            <nav className="mbs-subnav-pills" aria-label="Company sections">
              {aboutSubNav.map((item) => (
                <Link
                  key={item.slug}
                  to={item.to}
                  className={`mbs-subnav-pill ${
                    activeSlug === item.slug ? "is-active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/company/testimonials"
                className={`mbs-subnav-pill ${
                  activeSlug === "testimonials" ? "is-active" : ""
                }`}
              >
                Testimonials
              </Link>
              <Link
                to="/company/careers"
                className={`mbs-subnav-pill ${
                  activeSlug === "careers" ? "is-active" : ""
                }`}
              >
                Careers
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================
   1. MEET THE TEAM (/company/our-team)
   Matches madebyshape.co.uk/meet-the-team/
   ========================================= */
function OurTeamView() {
  const { firevianQuote, learningCulture } = ourTeamPageData;

  return (
    <div className="mbs-about-page">
      <SubPageNav activeSlug="our-team" />

      <section style={{ padding: "56px 0 40px" }}>
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-centered-head">
              <div className="mbs-eyebrow">
                <span className="mbs-dot" aria-hidden="true" />
                {ourTeamPageData.eyebrow}
              </div>
              <h1>{ourTeamPageData.title}</h1>
              <p
                className="mbs-ab-story-copy"
                style={{ marginTop: 18, marginBottom: 0 }}
              >
                {ourTeamPageData.subtitle}
              </p>
            </div>

            <div className="mbs-team-grid-4">
              {teamMembers.map((member) => (
                <TeamPortraitCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mbs-ab-story">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-culture-split">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  {firevianQuote.heading}
                </div>
                <h2 className="mbs-ab-story-h2" style={{ marginBottom: 18 }}>
                  &ldquo;{firevianQuote.quote}&rdquo;
                </h2>
                <p className="mbs-ab-story-copy">
                  <strong>{firevianQuote.name}</strong> — {firevianQuote.role}
                </p>
                <p className="mbs-ab-story-copy">{learningCulture.paragraphs[0]}</p>
                <p className="mbs-ab-story-copy">{learningCulture.paragraphs[1]}</p>
              </div>

              <div className="mbs-ab-culture-photo">
                <img src={learningCulture.image} alt="Firevy learning culture" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================
   2. CULTURE & EVENTS (/company/events-activities)
   Matches madebyshape.co.uk/culture/
   ========================================= */
function EventsActivitiesView() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Team", "Culture", "People"];
  const visibleGallery =
    filter === "All"
      ? eventsActivitiesData.gallery
      : eventsActivitiesData.gallery.filter((item) => item.category === filter);

  return (
    <div className="mbs-about-page">
      <SubPageNav activeSlug="events-activities" />

      <section className="mbs-culture-hero">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ai-collage-stage">
              <div className="mbs-ai-photo mbs-ai-photo-1" aria-hidden="true">
                <img src={teamImg} alt="" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-2" aria-hidden="true">
                <img src={kreniImg} alt="" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-3" aria-hidden="true">
                <img src={rutvikImg} alt="" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-4" aria-hidden="true">
                <img src={cultureImg} alt="" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-5" aria-hidden="true">
                <img src={officeImg} alt="" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-6" aria-hidden="true">
                <img src={sahajImg} alt="" />
              </div>

              <div className="mbs-ai-center">
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  {eventsActivitiesData.eyebrow}
                </div>
                <h1 className="mbs-ai-heading">{eventsActivitiesData.title}</h1>
                <p
                  className="mbs-ab-story-copy"
                  style={{ maxWidth: 480, margin: "0 auto 24px" }}
                >
                  {eventsActivitiesData.subtitle}
                </p>
                <GooeyButton
                  variant="lime"
                  onClick={() => {
                    const el = document.getElementById("culture-gallery");
                    if (el) {
                      window.__lenis ? window.__lenis.scrollTo(el) : el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  I&rsquo;m intrigued
                </GooeyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mbs-ab-story" id="culture-gallery">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-story-grid" style={{ marginBottom: 40 }}>
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Culture at Firevy
                </div>
                <h2 className="mbs-ab-story-h2">
                  Celebrating curiosity, craftsmanship and camaraderie.
                </h2>
              </div>

              <div className="mbs-subnav-pills" style={{ alignSelf: "end" }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`mbs-subnav-pill ${filter === cat ? "is-active" : ""}`}
                    onClick={() => setFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mbs-culture-gallery-grid">
              <div className="mbs-culture-lime-stat">
                <div>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>
                    STUDIO HERITAGE
                  </span>
                </div>
                <div>
                  <strong>23+ Yrs</strong>
                  <p style={{ margin: "8px 0 0", fontSize: 15 }}>
                    An open, collaborative studio culture trusted by 2800+
                    global clients.
                  </p>
                </div>
              </div>

              {visibleGallery.map((item) => (
                <article className="mbs-culture-card" key={item.id}>
                  <div className="mbs-culture-card-media">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <div className="mbs-culture-card-body">
                    <span className="mbs-tag-pill">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.caption}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mbs-editorial-grid-3" style={{ marginTop: 40 }}>
              {eventsActivitiesData.highlights.map((item) => (
                <article className="mbs-editorial-card" key={item.number}>
                  <span className="mbs-tag-pill">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================
   3. TESTIMONIALS (/company/testimonials)
   Matches madebyshape.co.uk/testimonials/
   ========================================= */
function TestimonialsView() {
  return (
    <div className="mbs-about-page">
      <SubPageNav activeSlug="testimonials" />

      <section style={{ padding: "56px 0 24px" }}>
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ab-centered-head">
              <div className="mbs-eyebrow">
                <span className="mbs-dot" aria-hidden="true" />
                Client Testimonials &amp; Reviews
              </div>
              <h1>Trusted by teams worldwide.</h1>
            </div>

            <div className="mbs-testi-grid">
              {testimonials.map((item, idx) => {
                const vis = TESTI_VISUALS[idx % TESTI_VISUALS.length];
                return (
                  <article className="mbs-testi-item" key={item.id}>
                    <div className="mbs-testi-visual">
                      <img
                        src={vis.bg}
                        alt={item.projectTag}
                        className="mbs-testi-bg"
                        loading="lazy"
                      />
                      <span className="mbs-testi-tag-title">
                        {item.projectTag}
                      </span>

                      <div className="mbs-testi-author-cutout">
                        <InvertedCorner
                          position="tl"
                          className="mbs-blog-corner-t"
                        />
                        <InvertedCorner
                          position="tl"
                          className="mbs-blog-corner-r"
                        />
                        <img src={vis.avatar} alt={item.author} />
                        <div>
                          <strong>{item.author}</strong>
                          <span>{item.role}</span>
                        </div>
                      </div>
                    </div>

                    <blockquote className="mbs-testi-quote">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================
   4. CEO MESSAGE (/company/ceo-message)
   ========================================= */
function CeoMessageView() {
  const { ceo, cto, tenets } = ceoMessageData;

  return (
    <div className="mbs-about-page">
      <SubPageNav activeSlug="ceo-message" />

      <section style={{ padding: "56px 0 24px" }}>
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-eyebrow">
              <span className="mbs-dot" aria-hidden="true" />
              {ceoMessageData.eyebrow}
            </div>
            <h1 className="mbs-work-heading" style={{ marginBottom: 18 }}>
              {ceoMessageData.title}
            </h1>
            <p className="mbs-ab-story-copy" style={{ maxWidth: 680 }}>
              {ceoMessageData.subtitle}
            </p>

            <div className="mbs-leader-split">
              <div className="mbs-leader-card">
                <img
                  src={ceo.image}
                  alt={ceo.name}
                  style={{ objectPosition: ceo.objectPosition }}
                />
                <div className="mbs-team-cutout">
                  <InvertedCorner position="tl" className="mbs-blog-corner-t" />
                  <InvertedCorner position="tl" className="mbs-blog-corner-r" />
                  <strong>{ceo.name}</strong>
                  <span>{ceo.role}</span>
                </div>
              </div>

              <div>
                <blockquote className="mbs-ab-story-lead">
                  &ldquo;{ceo.quote}&rdquo;
                </blockquote>
                {ceo.paragraphs.map((p) => (
                  <p className="mbs-ab-story-copy" key={p.slice(0, 24)}>
                    {p}
                  </p>
                ))}

                <div
                  className="mbs-editorial-card"
                  style={{ marginTop: 28, flexDirection: "row", alignItems: "center", gap: 20 }}
                >
                  <img
                    src={cto.image}
                    alt={cto.name}
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 16,
                      objectFit: "cover",
                      objectPosition: cto.objectPosition,
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <h3 style={{ fontSize: 18 }}>{cto.heading}</h3>
                    <span style={{ fontSize: 13, color: "var(--mbs-muted)" }}>
                      {cto.name} · {cto.role}
                    </span>
                    <p style={{ marginTop: 6 }}>{cto.message}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mbs-editorial-grid-3">
              {tenets.map((item) => (
                <article className="mbs-editorial-card" key={item.number}>
                  <span className="mbs-tag-pill">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================
   5. BROCHURE & CAREERS
   ========================================= */
function BrochureView() {
  return (
    <div className="mbs-about-page">
      <SubPageNav activeSlug="brochure" />

      <section style={{ padding: "56px 0 80px" }}>
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-eyebrow">
              <span className="mbs-dot" aria-hidden="true" />
              {brochureData.eyebrow}
            </div>
            <h1 className="mbs-work-heading" style={{ marginBottom: 18 }}>
              {brochureData.title}
            </h1>
            <p className="mbs-ab-story-copy" style={{ maxWidth: 720 }}>
              {brochureData.overviewDescription}
            </p>

            <div className="mbs-editorial-grid-3">
              {brochureData.cards.map((card) => (
                <article className="mbs-editorial-card" key={card.number}>
                  <span className="mbs-tag-pill">
                    {card.number} · {card.tag}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <ul style={{ margin: "8px 0 0", paddingLeft: 18, color: "var(--mbs-ink)", fontSize: 14 }}>
                    {card.points.map((pt) => (
                      <li key={pt} style={{ marginBottom: 6 }}>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mbs-about-actions">
              <GooeyButton variant="lime" onClick={() => window.print()}>
                Print / Save Company Profile
              </GooeyButton>
              <Link to="/contact" className="mbs-link">
                <Printer size={15} /> Request tailored capability deck{" "}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const CAREERS = [
  {
    n: "01",
    tag: "Remote · Full-time",
    title: "Frontend Engineer",
    desc: "Craft accessible, responsive React interfaces and modular component systems.",
  },
  {
    n: "02",
    tag: "Remote · Full-time",
    title: "Backend Engineer",
    desc: "Design reliable APIs, data pipelines, and resilient cloud integrations.",
  },
  {
    n: "03",
    tag: "Remote · Full-time",
    title: "Product Designer",
    desc: "Shape end-to-end digital product journeys from discovery to polished UI.",
  },
];

function CareersView() {
  return (
    <div className="mbs-about-page">
      <SubPageNav activeSlug="careers" />

      <section style={{ padding: "56px 0 88px" }}>
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-eyebrow">
              <span className="mbs-dot" aria-hidden="true" />
              Careers
            </div>
            <h1 className="mbs-work-heading" style={{ marginBottom: 18 }}>
              Build meaningful products with us.
            </h1>
            <p className="mbs-ab-story-copy" style={{ maxWidth: 680 }}>
              We collaborate across locations and time zones with people who
              value ownership, curiosity, and craft.
            </p>

            <div className="mbs-editorial-grid-3">
              {CAREERS.map((role) => (
                <article className="mbs-editorial-card" key={role.n}>
                  <span className="mbs-tag-pill">
                    {role.n} · {role.tag}
                  </span>
                  <h3>{role.title}</h3>
                  <p>{role.desc}</p>
                  <div style={{ marginTop: "auto", paddingTop: 12 }}>
                    <Link to="/contact" className="mbs-link">
                      Apply via contact <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CompanyPage() {
  const { slug } = useParams();

  if (slug === "our-team" || slug === "team") return <OurTeamView />;
  if (slug === "events-activities") return <EventsActivitiesView />;
  if (slug === "testimonials") return <TestimonialsView />;
  if (slug === "ceo-message") return <CeoMessageView />;
  if (slug === "brochure") return <BrochureView />;
  if (slug === "careers") return <CareersView />;

  if (slug === "about-firevy" || slug === "about") {
    return (
      <div className="mbs-about-page">
        <SubPageNav activeSlug="about-firevy" />
        <AboutPage compactTop />
      </div>
    );
  }

  return <AboutPage />;
}
