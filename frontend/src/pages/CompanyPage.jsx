import React, { useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Printer,
  Quote,
} from "lucide-react";
import {
  aboutHeroContent,
  aboutSubNav,
  brochureData,
  ceoMessageData,
  eventsActivitiesData,
  ourTeamPageData,
  storyContent,
  teamMembers,
  whyChooseItems,
} from "../data/aboutData";
import AboutCTA from "../components/sections/AboutCTA";
import Testimonials from "../components/sections/Testimonials";
import "../styles/AboutPage.css";

function SubPageHeader({ activeSlug, eyebrow, title, subtitle }) {
  return (
    <section className="ab-sub-hero">
      <div className="ab-shell">
        <div className="ab-sub-topbar">
          <Link className="ab-sub-back" to="/about">
            <ArrowLeft size={16} /> Back to About Us
          </Link>

          <nav className="ab-sub-nav" aria-label="About Us sections">
            {aboutSubNav.map((item) => (
              <Link
                key={item.slug}
                to={item.to}
                className={`ab-sub-tab ${
                  activeSlug === item.slug ? "is-active" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="ab-label">
          <span className="ab-dot" aria-hidden="true" />
          {eyebrow}
        </div>

        <h1 className="ab-sub-title">{title}</h1>
        {subtitle && <p className="ab-sub-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}

function AboutFirevyView() {
  return (
    <div className="about-page">
      <SubPageHeader
        activeSlug="about-firevy"
        eyebrow={aboutHeroContent.label}
        title={`${storyContent.titleStart} ${storyContent.titleAccent}`}
        subtitle={aboutHeroContent.lead}
      />

      <section className="ab-sub-band">
        <div className="ab-shell">
          <div className="ab-showcase-frame" style={{ marginTop: 0 }}>
            <img
              src={aboutHeroContent.studioBannerUrl}
              alt="Firevy.Co team and workspace"
              className="ab-showcase-img"
            />
            <div className="ab-showcase-grid" aria-hidden="true" />
            <div className="ab-showcase-glow" aria-hidden="true" />

            <div className="ab-showcase-top">
              <span className="ab-showcase-tag">
                <i aria-hidden="true" />
                {aboutHeroContent.bannerEyebrow}
              </span>
              <div className="ab-showcase-pills">
                {aboutHeroContent.bannerTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="ab-showcase-bottom">
              <h2 className="ab-showcase-statement">
                {aboutHeroContent.bannerStatement}
              </h2>
              <div className="ab-showcase-stamp" aria-hidden="true">
                <span>Est. 2002</span>
                <b>
                  ISO
                  <br />
                  27001
                </b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-story">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />
          <div className="ab-story-grid">
            <aside className="ab-story-aside">
              <div className="ab-label">
                <span className="ab-dot" aria-hidden="true" />
                Company profile
              </div>
              <h2 className="ab-story-heading">
                Built around people, security &amp; outcomes.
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

            <div className="ab-story-main">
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

              <div className="ab-metrics-row">
                {storyContent.metrics.map((metric) => (
                  <div className="ab-metric-item" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-why">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />
          <div className="ab-label">
            <span className="ab-dot" aria-hidden="true" />
            Core values
          </div>
          <div className="ab-tenets-grid" style={{ marginTop: 0 }}>
            {whyChooseItems.map((item) => (
              <article className="ab-why-card" key={item.number}>
                <span className="ab-why-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AboutCTA />
    </div>
  );
}

function CeoMessageView() {
  const { ceo, cto, tenets } = ceoMessageData;

  return (
    <div className="about-page">
      <SubPageHeader
        activeSlug="ceo-message"
        eyebrow={ceoMessageData.eyebrow}
        title={ceoMessageData.title}
        subtitle={ceoMessageData.subtitle}
      />

      <section className="ab-sub-band">
        <div className="ab-shell">
          <div className="ab-leader-grid">
            <aside className="ab-leader-portrait-card">
              <img
                src={ceo.image}
                alt={`${ceo.name} — ${ceo.role}`}
                style={{ objectPosition: ceo.objectPosition }}
              />
              <div className="ab-leader-caption">
                <strong>{ceo.name}</strong>
                <span>{ceo.role}</span>
              </div>
            </aside>

            <div className="ab-leader-letter">
              <blockquote className="ab-leader-quote">
                &ldquo;{ceo.quote}&rdquo;
              </blockquote>

              {ceo.paragraphs.map((para) => (
                <p key={para.slice(0, 28)}>{para}</p>
              ))}

              <div className="ab-cto-box">
                <img
                  src={cto.image}
                  alt={`${cto.name} — ${cto.role}`}
                  style={{ objectPosition: cto.objectPosition }}
                />
                <div>
                  <h3>{cto.heading}</h3>
                  <small>
                    {cto.name} · {cto.role}
                  </small>
                  <p>{cto.message}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="ab-tenets-grid">
            {tenets.map((item) => (
              <article className="ab-why-card" key={item.number}>
                <span className="ab-why-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AboutCTA />
    </div>
  );
}

function OurTeamView() {
  const { firevianQuote, learningCulture } = ourTeamPageData;

  return (
    <div className="about-page">
      <SubPageHeader
        activeSlug="our-team"
        eyebrow={ourTeamPageData.eyebrow}
        title={ourTeamPageData.title}
        subtitle={ourTeamPageData.subtitle}
      />

      <section className="ab-sub-band">
        <div className="ab-shell">
          <div className="ab-team-grid">
            {teamMembers.map((member) => (
              <article key={member.id} className="ab-team-card">
                <div className="ab-portrait-wrap">
                  <img
                    src={member.imageUrl}
                    alt={`${member.name} — ${member.role}`}
                    className="ab-portrait-img"
                    style={
                      member.objectPosition
                        ? { objectPosition: member.objectPosition }
                        : undefined
                    }
                    loading="lazy"
                  />
                  <div className="ab-portrait-rollover">
                    <p>{member.bio}</p>
                  </div>
                </div>
                <div className="ab-team-meta">
                  <div>
                    <h3>{member.name}</h3>
                    <span>{member.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-testimonials">
        <div className="ab-shell">
          <div className="ab-testimonials-grid">
            <div className="ab-testimonials-intro">
              <div className="ab-label">
                <span className="ab-dot" aria-hidden="true" />
                {firevianQuote.heading}
              </div>
              <h2>Culture built on trust &amp; ownership.</h2>
              <p>{learningCulture.paragraphs[0]}</p>
            </div>

            <div className="ab-testimonial-card">
              <div className="ab-testimonial-top">
                <span className="ab-quote-badge" aria-hidden="true">
                  <Quote size={17} />
                </span>
                <span className="ab-testimonial-tag">Team Voice</span>
              </div>
              <blockquote className="ab-testimonial-quote">
                &ldquo;{firevianQuote.quote}&rdquo;
              </blockquote>
              <div className="ab-testimonial-author">
                <strong>{firevianQuote.name}</strong>
                <span>{firevianQuote.role}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-sub-band" style={{ paddingTop: 72 }}>
        <div className="ab-shell">
          <div className="ab-story-grid">
            <div>
              <div className="ab-label">
                <span className="ab-dot" aria-hidden="true" />
                {learningCulture.heading}
              </div>
              <h2 className="ab-story-heading">
                Growing together on every build.
              </h2>
              <p className="ab-story-copy" style={{ marginBottom: 18 }}>
                {learningCulture.paragraphs[0]}
              </p>
              <p className="ab-story-copy">{learningCulture.paragraphs[1]}</p>
            </div>

            <div className="ab-gallery-card">
              <div className="ab-gallery-media">
                <img
                  src={learningCulture.image}
                  alt="Firevy.Co culture and team"
                />
              </div>
              <div className="ab-gallery-info">
                <span className="ab-gallery-cat">Life @ Firevy.Co</span>
                <h3>Collaborative studio environment</h3>
                <p>
                  Open dialogue, mutual mentoring, and ownership across design
                  and engineering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutCTA />
    </div>
  );
}

function EventsActivitiesView() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Team", "Culture", "People"];
  const visibleGallery =
    filter === "All"
      ? eventsActivitiesData.gallery
      : eventsActivitiesData.gallery.filter((item) => item.category === filter);

  return (
    <div className="about-page">
      <SubPageHeader
        activeSlug="events-activities"
        eyebrow={eventsActivitiesData.eyebrow}
        title={eventsActivitiesData.title}
        subtitle={eventsActivitiesData.subtitle}
      />

      <section className="ab-sub-band">
        <div className="ab-shell">
          <div className="ab-filter-row" role="group" aria-label="Filter moments">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ab-sub-tab ${filter === cat ? "is-active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="ab-gallery-grid">
            {visibleGallery.map((item) => (
              <article className="ab-gallery-card" key={item.id}>
                <div className="ab-gallery-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="ab-gallery-info">
                  <span className="ab-gallery-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ab-tenets-grid">
            {eventsActivitiesData.highlights.map((item) => (
              <article className="ab-why-card" key={item.number}>
                <span className="ab-why-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AboutCTA />
    </div>
  );
}

function BrochureView() {
  return (
    <div className="about-page">
      <SubPageHeader
        activeSlug="brochure"
        eyebrow={brochureData.eyebrow}
        title={brochureData.title}
        subtitle={brochureData.subtitle}
      />

      <section className="ab-sub-band">
        <div className="ab-shell">
          <div className="ab-story-note-box">
            <span className="ab-placeholder-pill">
              {brochureData.overviewHeading}
            </span>
            <p>{brochureData.overviewDescription}</p>
          </div>

          <div className="ab-brochure-grid">
            {brochureData.cards.map((card) => (
              <article className="ab-brochure-card" key={card.number}>
                <div className="ab-brochure-top">
                  <span className="ab-why-num" style={{ marginBottom: 0 }}>
                    {card.number}
                  </span>
                  <span className="ab-brochure-tag">{card.tag}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <ul className="ab-brochure-points">
                  {card.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div
            className="ab-closing-actions"
            style={{ marginTop: 40 }}
          >
            <button
              type="button"
              className="ab-pill-btn"
              onClick={() => window.print()}
            >
              Print / Save Company Profile
              <span className="ab-pill-icon" aria-hidden="true">
                <Printer size={15} />
              </span>
            </button>

            <Link className="ab-text-link" to="/contact">
              Request tailored capability deck
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <AboutCTA />
    </div>
  );
}

const legacyCompanyPages = {
  careers: {
    eyebrow: "Careers",
    title: "Build meaningful products with us.",
    subtitle:
      "We collaborate across locations and time zones with people who value ownership, curiosity, and craft.",
    cards: [
      {
        n: "01",
        title: "Frontend Engineer",
        desc: "Craft accessible, responsive React interfaces and modular component systems.",
        tags: ["Remote", "Full-time", "React"],
      },
      {
        n: "02",
        title: "Backend Engineer",
        desc: "Design reliable APIs, data pipelines, and resilient cloud integrations.",
        tags: ["Remote", "Full-time", "Node.js"],
      },
      {
        n: "03",
        title: "Product Designer",
        desc: "Shape end-to-end digital product journeys from discovery to polished UI.",
        tags: ["Remote", "Full-time", "UI/UX"],
      },
    ],
  },
};

/**
 * Dedicated company sub-pages supporting all About Us dropdown routes:
 * /company/about-firevy, /company/ceo-message, /company/our-team,
 * /company/events-activities, /company/brochure, plus /company/careers
 * and /company/testimonials.
 */
export default function CompanyPage() {
  const { slug } = useParams();

  if (slug === "about-firevy" || slug === "about") {
    return <AboutFirevyView />;
  }
  if (slug === "ceo-message") {
    return <CeoMessageView />;
  }
  if (slug === "our-team" || slug === "team") {
    return <OurTeamView />;
  }
  if (slug === "events-activities") {
    return <EventsActivitiesView />;
  }
  if (slug === "brochure") {
    return <BrochureView />;
  }
  if (slug === "testimonials") {
    return (
      <div className="about-page">
        <SubPageHeader
          activeSlug=""
          eyebrow="Testimonials"
          title="Trusted by teams worldwide."
          subtitle="What partners appreciate most about collaborating with Firevy.Co."
        />
        <Testimonials />
        <AboutCTA />
      </div>
    );
  }

  if (slug === "careers") {
    const data = legacyCompanyPages.careers;
    return (
      <div className="about-page">
        <SubPageHeader
          activeSlug=""
          eyebrow={data.eyebrow}
          title={data.title}
          subtitle={data.subtitle}
        />
        <section className="ab-sub-band">
          <div className="ab-shell">
            <div className="ab-brochure-grid" style={{ marginTop: 0 }}>
              {data.cards.map((card) => (
                <article className="ab-brochure-card" key={card.n}>
                  <div className="ab-brochure-top">
                    <span className="ab-why-num" style={{ marginBottom: 0 }}>
                      {card.n}
                    </span>
                    <span className="ab-brochure-tag">{card.tags[0]}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <div className="ab-closing-actions" style={{ marginTop: "auto" }}>
                    <Link className="ab-text-link" to="/contact">
                      Apply via contact <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <AboutCTA />
      </div>
    );
  }

  return <AboutFirevyView />;
}
