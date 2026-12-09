import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Layers3,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import "../styles/AboutPage.css";
import "../styles/AboutPageDetails.css";
import "../styles/WorkPage.css";

const projectShowcase = [
  {
    slug: "timesheet-application",
    title: "Terraform Timesheet Application",
    client: "Terraform",
    category: "Information Technology",
    description:
      "Increase efficiency with a simple timesheet application offering powerful reporting and automated workflow management.",
    technology: "PowerApps · SharePoint · Microsoft 365",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    label: "Workflow Management",
  },
  {
    slug: "job-portal-website",
    title: "Job Portal Website Development",
    client: "Recruitment Platform",
    category: "Human Resources",
    description:
      "A modern recruitment platform connecting job seekers with opportunities through smart search, profiles and application management.",
    technology: "React · Node.js · MongoDB",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    label: "Recruitment Platform",
  },
  {
    slug: "career-counseling-portal",
    title: "Career Counseling Portal",
    client: "Education Platform",
    category: "Education",
    description:
      "A digital mentoring experience that helps students explore their abilities, connect with coaches and plan their careers.",
    technology: "React · Dashboard · Analytics",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85",
    label: "Student Guidance",
  },
  {
    slug: "humanridge-hrms",
    title: "Humanridge HRMS",
    client: "Humanridge",
    category: "Human Resources",
    description:
      "A connected HR management experience for employee records, performance reviews, tasks and workforce insights.",
    technology: "Web Application · HRMS · Analytics",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    label: "HR Management",
  },
  {
    slug: "job-finder-app",
    title: "Job Finder App Development",
    client: "Job Finder",
    category: "Human Resources",
    description:
      "A mobile-first job discovery experience with job listings, candidate profiles and a simplified application journey.",
    technology: "Mobile App · React Native · API",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    label: "Mobile Experience",
  },
  {
    slug: "data-analytics-website",
    title: "Data And Analytics Website",
    client: "Analytics Platform",
    category: "Information Technology",
    description:
      "A data-focused platform concept for real-time metrics, reporting and clear business intelligence.",
    technology: "Data Visualization · Dashboard · API",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    label: "Business Intelligence",
  },
  {
    slug: "hrms-mobile-app",
    title: "HRMS App Development",
    client: "HR PORT",
    category: "Human Resources",
    description:
      "A mobile workspace for employee tasks, leave requests and everyday team management.",
    technology: "Mobile App · UI/UX · Cloud",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1200&q=85",
    label: "Workforce App",
  },
  {
    slug: "team-collaboration-app",
    title: "Team Collaboration App",
    client: "WORK LINK",
    category: "Information Technology",
    description:
      "A connected team workspace bringing departments, projects and conversations into one organised experience.",
    technology: "Web App · Collaboration · Cloud",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    label: "Team Workspace",
  },
  {
    slug: "sharepoint-migration",
    title: "SharePoint Migration",
    client: "Enterprise Cloud",
    category: "Information Technology",
    description:
      "An enterprise cloud migration concept focused on structured content, modern collaboration and reliable data transfer.",
    technology: "SharePoint · Microsoft 365 · Cloud",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85",
    label: "Cloud Transformation",
  },
  {
    slug: "sharepoint-powerplatform",
    title: "SharePoint Power Platform",
    client: "PowerApps",
    category: "Information Technology",
    description:
      "Low-code workflow and data grid solutions designed to simplify business processes and automate everyday tasks.",
    technology: "PowerApps · SharePoint · Power Automate",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    label: "Low-code Automation",
  },
  {
    slug: "fitness-app-development",
    title: "Fitness App Development",
    client: "FitPulse AI",
    category: "Healthcare",
    description:
      "A fitness tracking app concept bringing activity, health metrics and personal progress into one mobile dashboard.",
    technology: "Mobile App · Wearable Integration · AI",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    label: "Health & Fitness",
  },
  {
    slug: "covid-tracking-app",
    title: "COVID Tracking App",
    client: "Health Tracker",
    category: "Healthcare",
    description:
      "A health information experience with symptom logging, QR-based health records and accessible tracking tools.",
    technology: "Mobile App · QR · Health Dashboard",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
    label: "Health Technology",
  },
  {
    slug: "healthcare-portal",
    title: "OPD Healthcare Portal",
    client: "Healthcare Platform",
    category: "Healthcare",
    description:
      "A digital healthcare portal concept supporting doctor consultations, patient information and e-prescriptions.",
    technology: "Web Portal · Healthcare · Dashboard",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
    label: "Patient Experience",
  },
  {
    slug: "adani-health-safety",
    title: "Industrial Workplace Hazard Reporting",
    client: "Adani Emcare",
    category: "Utility Services",
    description:
      "A workplace safety application concept for reporting hazards, documenting audits and supporting safer operations.",
    technology: "Mobile App · Reporting · Analytics",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85",
    label: "Workplace Safety",
  },
  {
    slug: "medicine-delivery-app",
    title: "Medicine Delivery App",
    client: "Pharma Cart",
    category: "Healthcare",
    description:
      "A pharmacy shopping experience concept with product discovery, ordering and delivery-focused user journeys.",
    technology: "E-commerce · Mobile App · Payments",
    image:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=85",
    label: "Healthcare Commerce",
  },
];

const categories = [
  "All",
  "Information Technology",
  "Utility Services",
  "Personal Care & Cosmetic",
  "Food and Beverage",
  "Sports",
  "Ecommerce",
  "Education",
  "Media",
  "Social Networking",
  "Marketplace",
  "Retail",
  "Human Resources",
  "Healthcare",
  "Real Estate",
  "Logistics",
  "Finance",
  "Legal Services",
  "Gaming",
  "Entertainment",
  "Travel and Tourism",
  "Automotive Technology",
  "Home Service",
  "Agriculture",
];

const solutions = [
  {
    title: "Health Care App Development",
    slug: "healthcare-app-development",
  },
  {
    title: "Education App Development",
    slug: "education-app-development",
  },
  {
    title: "Uber Like App Development",
    slug: "uber-like-app-development",
  },
  {
    title: "Spotify Like App Development",
    slug: "spotify-like-app-development",
  },
  {
    title: "Zomato Like App Development",
    slug: "zomato-like-app-development",
  },
  {
    title: "Amazon Like App Development",
    slug: "amazon-like-app-development",
  },
  {
    title: "Visitor Management System",
    slug: "visitor-management-system",
  },
  {
    title: "Warehouse Management System",
    slug: "warehouse-management-system",
  },
  {
    title: "Clover App Development",
    slug: "clover-app-development",
  },
  {
    title: "Product Finder App Development",
    slug: "product-finder-app",
  },
  {
    title: "Eyelash Appointment Booking App",
    slug: "eyelash-appointment-booking",
  },
  {
    title: "Language Learning App",
    slug: "language-learning-app",
  },
];

const heroPillars = [
  { number: "01", label: "Multi-device experiences" },
  { number: "02", label: "Industry-focused solutions" },
  { number: "03", label: "Web & mobile products" },
];

const highlightCards = [
  {
    icon: Sparkles,
    title: "Multi-device experiences",
    description:
      "Thoughtful digital experiences across web, mobile and cloud.",
  },
  {
    icon: ArrowUpRight,
    title: "Industry-focused solutions",
    description:
      "Technology shaped around the needs of different industries.",
  },
  {
    icon: Phone,
    title: "Web & mobile products",
    description: "Connected products designed for people and businesses.",
  },
  {
    icon: Layers3,
    title: "Enterprise & low-code",
    description:
      "Structured workflows, migrations and intelligent dashboards.",
  },
];

function useReveal() {
  const pageRef = useRef(null);

  useEffect(() => {
    const elements = pageRef.current?.querySelectorAll(".ap-reveal");

    if (!elements?.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return pageRef;
}

function WorkHero() {
  return (
    <section className="ab-hero" id="work-top">
      <div className="ab-shell">
        <div className="ab-label">
          <span className="ab-dot" aria-hidden="true" />
          FIREVY.CO — OUR WORK
        </div>

        <motion.h1
          className="ab-hero-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          Our work.
          <br />
          Your next
          <br />
          possibility.
        </motion.h1>

        <div className="ab-hero-split">
          <div className="ab-hero-principles" aria-label="Work focus areas">
            {heroPillars.map((item) => (
              <div className="ab-principle-item" key={item.number}>
                <span className="ab-principle-num">{item.number}</span>
                <span aria-hidden="true">/</span>
                <span className="ab-principle-label">{item.label}</span>
              </div>
            ))}
          </div>

          <motion.div
            className="ab-hero-lead-col"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="ab-hero-lead">
              Insights from Firevy.Co experts who help ambitious businesses
              solve challenges through strategy, design and technology.
            </p>
            <p className="ab-hero-body">
              Explore selected web, mobile and cloud project concepts across
              different industries. Let&apos;s shape a happier tomorrow.
            </p>
            <Link className="ab-pill-btn" to="/contact">
              Request a quote
              <span className="ab-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="ab-showcase-frame"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90"
            alt="Modern creative workspace"
            className="ab-showcase-img"
          />
          <div className="ab-showcase-grid" aria-hidden="true" />
          <div className="ab-showcase-glow" aria-hidden="true" />

          <div className="ab-showcase-top">
            <span className="ab-showcase-tag">
              <i aria-hidden="true" />
              IDEAS INTO EXPERIENCES
            </span>
            <div className="ab-showcase-pills">
              <span>Web</span>
              <span>Mobile</span>
              <span>Cloud</span>
              <span>Digital</span>
            </div>
          </div>

          <div className="ab-showcase-bottom">
            <h2 className="ab-showcase-statement">
              Built for what&apos;s next.
            </h2>
            <div className="ab-showcase-stamp" aria-hidden="true">
              <span>Creative</span>
              <b>
                Thinking
                <br />
                &amp; Craft
              </b>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedWorkShowcase() {
  const featuredItems = projectShowcase.slice(0, 3);

  return (
    <section className="ap-gallery">
      <div className="ap-container">
        <div className="ap-section-heading is-centered ap-reveal">
          <span className="ap-eyebrow">
            <span className="ap-eyebrow-dot" />
            SELECTED HIGHLIGHTS
          </span>
          <h2>Ideas into experiences.</h2>
          <p>
            Featured web, mobile and enterprise project concepts crafted around
            clarity, usability and real business impact.
          </p>
        </div>

        <div className="ap-gallery-grid">
          {featuredItems.map((item, index) => (
            <Link
              to={`/work/${item.slug}`}
              className={`ap-gallery-card ${index === 0 ? "ap-gallery-large" : ""} ap-reveal`}
              key={item.slug}
              style={{ "--ap-delay": `${index * 120}ms` }}
            >
              <img src={item.image} alt={item.title} loading="lazy" />

              <div className="ap-gallery-overlay">
                <span>{item.label.toUpperCase()}</span>

                <div className="ap-gallery-card-bottom">
                  <h3>{item.title}</h3>
                  <span className="ap-gallery-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <span className="ap-gallery-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkApproachOverview() {
  const industryCount = categories.length - 1;

  return (
    <section className="ab-story" id="work-approach">
      <div className="ab-shell">
        <div className="ab-rule" aria-hidden="true" />

        <div className="ab-story-grid">
          <aside className="ab-story-aside">
            <div className="ab-label">
              <span className="ab-dot" aria-hidden="true" />
              Our approach
            </div>

            <h2 className="ab-story-heading">
              Digital ideas.
              <br />
              Real possibilities.
            </h2>

            <dl className="ab-meta-list">
              <div className="ab-meta-row">
                <dt>Sales (UAE)</dt>
                <dd>
                  <a href="tel:+971569619780" className="wk-meta-link">
                    🇦🇪 +971 569619780
                  </a>
                </dd>
              </div>
              <div className="ab-meta-row">
                <dt>Sales (India)</dt>
                <dd>
                  <a href="tel:+917069370629" className="wk-meta-link">
                    🇮🇳 +91 7069370629
                  </a>
                </dd>
              </div>
              <div className="ab-meta-row">
                <dt>Email</dt>
                <dd>
                  <a href="mailto:contact@firevy.co" className="wk-meta-link">
                    <Mail size={14} /> contact@firevy.co
                  </a>
                </dd>
              </div>
              <div className="ab-meta-row">
                <dt>Consultation</dt>
                <dd>
                  <a
                    href="https://calendly.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="wk-meta-link wk-meta-accent"
                  >
                    <CalendarDays size={14} /> Schedule a Meeting{" "}
                    <ArrowUpRight size={14} />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>

          <motion.div
            className="ab-story-main"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="ab-story-lead">
              Thoughtful digital experiences across web, mobile and cloud—built
              around the real needs of people and businesses.
            </p>
            <p className="ab-story-copy">
              From automated enterprise workflows and cloud migrations to
              consumer-ready mobile applications, every concept in our
              portfolio is designed to simplify complex operations and create
              lasting momentum.
            </p>

            <div className="ab-story-note-box">
              <span className="ab-placeholder-pill">
                Multi-device experiences
              </span>
              <p>
                Connected web, mobile and cloud products tailored for fast
                adoption, intuitive workflows and reliable everyday performance.
              </p>
            </div>

            <div className="ab-vision-card">
              <h3>Industry-focused solutions</h3>
              <p>
                Technology shaped around the distinct demands of{" "}
                {industryCount} industries—from Healthcare and HR to Education,
                Utility Services and Enterprise IT.
              </p>
            </div>

            <div className="ab-metrics-row" aria-label="Portfolio overview">
              <div className="ab-metric-item">
                <strong>{projectShowcase.length}</strong>
                <span>Selected project concepts</span>
              </div>
              <div className="ab-metric-item">
                <strong>{industryCount}</strong>
                <span>Industries represented</span>
              </div>
              <div className="ab-metric-item">
                <strong>{solutions.length}</strong>
                <span>Tailored product solutions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WorkHighlightsBand() {
  return (
    <section className="ap-experience">
      <div className="ap-container">
        <div className="ap-experience-inner ap-reveal">
          <div className="ap-experience-copy">
            <span className="ap-eyebrow">WHAT WE DELIVER</span>
            <h2>
              Web &amp; mobile products
              <span> built for people.</span>
            </h2>
            <p>
              Connected digital products combining clean interfaces, scalable
              cloud infrastructure and industry-specific workflows.
            </p>
          </div>

          <div className="ap-stats-grid">
            {highlightCards.map((item) => {
              const Icon = item.icon;
              return (
                <div className="ap-stat wk-stat-card" key={item.title}>
                  <div className="wk-stat-icon">
                    <Icon size={18} />
                  </div>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectPortfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectShowcase;

    return projectShowcase.filter(
      (project) =>
        project.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory]);

  return (
    <section className="wk-portfolio" id="work-projects">
      <div className="ab-shell">
        <div className="ab-rule" aria-hidden="true" />

        <div className="ab-team-head">
          <div>
            <div className="ab-label">
              <span className="ab-dot" aria-hidden="true" />
              Portfolio / Selected work
            </div>
            <h2 className="ab-section-title">
              Industry-focused
              <br />
              insights.
            </h2>
            <p className="ab-team-desc">
              Explore selected web, mobile and cloud project concepts across
              different industries.
            </p>
          </div>

          <div className="ab-team-note">
            <span className="ab-placeholder-pill">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "PROJECT" : "PROJECTS"}
            </span>
            <p>
              WEB · MOBILE · CLOUD · DIGITAL — filter by industry below to
              explore relevant work.
            </p>
          </div>
        </div>

        <div className="wk-filter-area">
          <span className="wk-filter-label">FILTER BY INDUSTRY</span>
          <div className="ab-filter-row wk-filter-row">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`ab-sub-tab wk-filter-btn ${
                  activeCategory === category ? "is-active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="wk-project-grid">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.06 }}
              >
                <Link
                  to={`/work/${project.slug}`}
                  className={`wk-project-card ${
                    index % 2 ? "wk-card-offset" : ""
                  }`}
                >
                  <div className="wk-project-visual">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />
                    <span className="wk-project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="wk-project-view">
                      View project <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <div className="wk-project-body">
                    <div className="wk-project-top">
                      <span className="wk-project-category">
                        {project.category}
                      </span>
                      <span className="wk-project-arrow" aria-hidden="true">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="ap-tags wk-project-tags">
                      {project.technology.split(" · ").map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="wk-empty">
            <span className="ab-placeholder-pill">{activeCategory}</span>
            <h3>More projects coming soon.</h3>
            <p>
              We&apos;re preparing new case studies for this industry. View our
              full portfolio in the meantime.
            </p>
            <button
              type="button"
              className="ab-pill-btn"
              onClick={() => setActiveCategory("All")}
            >
              View all projects
              <span className="ab-pill-icon" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function WorkSolutions() {
  return (
    <section className="ab-approach" id="work-solutions">
      <div className="ab-shell">
        <div className="ab-rule" aria-hidden="true" />

        <div className="ab-label">
          <span className="ab-dot" aria-hidden="true" />
          What we create
        </div>

        <h2 className="ab-giant-word">Solutions</h2>

        <div className="ab-approach-body">
          <div className="ab-approach-intro">
            <h3 className="ab-approach-desc">
              Solutions for ambitious ideas.
            </h3>
            <p className="ab-approach-sub">
              From enterprise platforms to customer-facing applications, we help
              shape digital products around real business needs.
            </p>
            <Link className="ab-pill-btn" to="/contact">
              Discuss your project
              <span className="ab-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          <div className="ab-approach-list" role="list">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.slug}
                role="listitem"
                className="ab-approach-row"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
              >
                <Link
                  to={`/solutions/${solution.slug}`}
                  className="ab-approach-trigger wk-solution-link"
                >
                  <span className="ab-approach-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="ab-approach-heading">
                    <h3>{solution.title}</h3>
                  </div>
                  <span className="ab-approach-toggle" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkIndustriesMarquee() {
  const marqueeIndustries = categories.filter((c) => c !== "All");

  return (
    <section className="wk-marquee-section" aria-label="Industries we serve">
      <div className="ab-shell">
        <div className="ab-marquee-wrap wk-marquee-wrap">
          <div className="ab-marquee-track">
            {[0, 1].map((dupIndex) => (
              <div
                className="ab-marquee-group"
                key={dupIndex}
                aria-hidden={dupIndex === 1}
              >
                {marqueeIndustries.map((industry) => (
                  <span
                    className="ab-marquee-item"
                    key={`${dupIndex}-${industry}`}
                  >
                    {industry}
                    <i className="ab-marquee-dot" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkCTA() {
  return (
    <section className="ab-closing" id="work-cta">
      <div className="ab-shell">
        <div className="ab-label">
          <span className="ab-dot" aria-hidden="true" />
          Have a project in mind?
        </div>

        <h2 className="ab-closing-title">
          Let&apos;s convert your
          <br />
          ideas into reality.
        </h2>

        <div className="ab-closing-actions">
          <Link className="ab-pill-btn" to="/contact">
            Request a free quote
            <span className="ab-pill-icon" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>

          <a
            className="ab-text-link"
            href="https://calendly.com/"
            target="_blank"
            rel="noreferrer"
          >
            Schedule a meeting
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectDetail({ project }) {
  const techString =
    project.technology ||
    (Array.isArray(project.tech) ? project.tech.join(" · ") : "");
  const industryLabel = project.industry || project.category;

  return (
    <main className="work-page about-page ap-page">
      <section className="ab-sub-hero">
        <div className="ab-shell">
          <div className="ab-sub-topbar">
            <Link className="ab-sub-back" to="/work">
              <ArrowLeft size={15} /> Back to all projects
            </Link>
            <span className="ab-sub-tab is-active">{project.category}</span>
          </div>

          <motion.h1
            className="ab-sub-title wk-detail-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.title}
          </motion.h1>

          <p className="ab-sub-subtitle">{project.description}</p>

          {project.image ? (
            <div className="wk-detail-media">
              <img src={project.image} alt={project.title} />
            </div>
          ) : (
            <div className="ab-showcase-frame">
              <div className="ab-showcase-grid" aria-hidden="true" />
              <div className="ab-showcase-glow" aria-hidden="true" />
              <div className="ab-showcase-top">
                <span className="ab-showcase-tag">
                  <i aria-hidden="true" />
                  {project.client}
                </span>
                {project.metric && (
                  <div className="ab-showcase-pills">
                    <span>{project.metric}</span>
                  </div>
                )}
              </div>
              <div className="ab-showcase-bottom">
                <h2 className="ab-showcase-statement">{project.category}</h2>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="ab-sub-band">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />

          <div className="wk-detail-meta">
            <dl className="ab-meta-list">
              <div className="ab-meta-row">
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div className="ab-meta-row">
                <dt>Industry</dt>
                <dd>{industryLabel}</dd>
              </div>
              {techString && (
                <div className="ab-meta-row">
                  <dt>Technology</dt>
                  <dd>{techString}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      <section className="ab-closing">
        <div className="ab-shell">
          <div className="ab-rule" aria-hidden="true" />
          <div className="ab-label">
            <span className="ab-dot" aria-hidden="true" />
            Next step
          </div>
          <h2 className="ab-closing-title">Have a similar idea?</h2>
          <div className="ab-closing-actions">
            <Link to="/project-planner" className="ab-pill-btn">
              Start a project
              <span className="ab-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
            <Link to="/work" className="ab-text-link">
              Explore more work <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function WorkPage() {
  const { slug } = useParams();
  const pageRef = useReveal();

  if (slug) {
    const project =
      projectShowcase.find((item) => item.slug === slug) ||
      projects.find((item) => item.slug === slug);

    if (!project) {
      return (
        <main className="work-page about-page ap-page">
          <section className="ab-sub-hero wk-not-found">
            <div className="ab-shell">
              <div className="ab-label">
                <span className="ab-dot" aria-hidden="true" />
                404
              </div>
              <h1 className="ab-sub-title">Project not found.</h1>
              <div className="ab-closing-actions" style={{ marginTop: 32 }}>
                <Link to="/work" className="ab-pill-btn">
                  Back to our work
                  <span className="ab-pill-icon" aria-hidden="true">
                    <ArrowLeft size={15} />
                  </span>
                </Link>
              </div>
            </div>
          </section>
        </main>
      );
    }

    return <ProjectDetail project={project} />;
  }

  return (
    <main className="work-page about-page ap-page" ref={pageRef}>
      <WorkHero />
      <FeaturedWorkShowcase />
      <WorkApproachOverview />
      <WorkHighlightsBand />
      <ProjectPortfolio />
      <WorkSolutions />
      <WorkIndustriesMarquee />
      <WorkCTA />
    </main>
  );
}
