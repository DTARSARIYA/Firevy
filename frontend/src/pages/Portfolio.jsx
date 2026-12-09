import React, { useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GooeyButton, InvertedCorner } from "../components/common/ShapePrimitives";
import workWebappVideo from "../assets/videos/work-webapp.mp4";
import workEcomVideo from "../assets/videos/work-ecom.mp4";
import workBrandVideo from "../assets/videos/work-brand.mp4";
import "../styles/Portfolio.css";

const CATEGORY_DEFS = [
  { name: "Explore all", slug: "all" },
  { name: "Web Development", slug: "web-development" },
  { name: "Mobile Applications", slug: "mobile-applications" },
  { name: "Enterprise Software", slug: "enterprise-software" },
  { name: "AI & Data", slug: "ai-data" },
  { name: "Cloud Solutions", slug: "cloud-solutions" },
  { name: "E-commerce", slug: "e-commerce" },
  { name: "Cybersecurity", slug: "cybersecurity" },
  { name: "Healthcare", slug: "healthcare" },
  { name: "FinTech", slug: "fintech" },
  { name: "SaaS", slug: "saas" },
  { name: "B2B", slug: "b2b" },
];

const CATEGORY_ALIASES = {
  "web-mobile": "mobile-applications",
  "cloud-devops": "cloud-solutions",
};

const PORTFOLIO_PROJECTS = [
  {
    slug: "nexaflow-enterprise-erp-portal",
    primaryCategory: "enterprise-software",
    categories: ["enterprise-software", "web-development", "saas", "b2b"],
    year: "2026",
    client: "NexaFlow Systems",
    title: "Unified ERP & operations portal for multi-region teams",
    tags: ["Enterprise", "Web Platform", "UX Design"],
    video: workWebappVideo,
    image: "/images/portfolio/data-analytics-website.png",
    industry: "B2B SaaS & Operations",
    description:
      "Replaced fragmented legacy spreadsheets and siloed tools with a role-based cloud ERP platform connecting finance, procurement, and delivery.",
    challenge:
      "Regional branches relied on disconnected legacy databases and manual CSV exports, causing slow billing cycles and limited visibility for leadership.",
    solution:
      "Engineered a centralized web platform with modular microservices, real-time inventory and billing sync, and role-based executive dashboards.",
    outcomes: [
      { value: "48%", label: "Faster cycle time" },
      { value: "99.95%", label: "Uptime SLA" },
      { value: "14K+", label: "Daily active users" },
    ],
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    slug: "medpulse-patient-clinician-suite",
    primaryCategory: "mobile-applications",
    categories: ["mobile-applications", "web-development", "healthcare"],
    year: "2025",
    client: "MedPulse Health IT",
    title: "Cross-platform patient & clinician scheduling suite",
    tags: ["Mobile App", "Healthcare", "Design System"],
    video: workEcomVideo,
    image: "/images/portfolio/health-mobile-app.png",
    industry: "Healthcare Technology",
    description:
      "A HIPAA-ready web and mobile portal unifying appointment booking, telehealth sessions, and live clinical status updates.",
    challenge:
      "Patients struggled with clunky legacy portals on mobile devices, while clinicians lacked synchronized scheduling across clinic locations.",
    solution:
      "Built responsive web and native mobile apps backed by a unified FHIR-compliant API layer with biometric login and automated reminders.",
    outcomes: [
      { value: "4.9★", label: "Mobile app rating" },
      { value: "40%", label: "Fewer no-shows" },
      { value: "<1.2s", label: "Median load time" },
    ],
    tech: ["React", "React Native", "TypeScript", "FHIR API", "AWS"],
  },
  {
    slug: "vantage-ai-ticket-triage-automation",
    primaryCategory: "ai-data",
    categories: ["ai-data", "enterprise-software", "fintech", "b2b"],
    year: "2026",
    client: "Vantage Data Desk",
    title: "AI-assisted IT ticket triage & compliance reporting",
    tags: ["AI & Data", "Automation", "Dashboard"],
    video: workBrandVideo,
    image: "/images/portfolio/performance-appraisal.png",
    industry: "FinTech & Compliance",
    description:
      "An enterprise automation layer that classifies incoming service requests, flags audit anomalies, and surfaces real-time operational insights.",
    challenge:
      "Support and compliance teams spent hundreds of hours weekly sorting incoming tickets, verifying logs, and compiling recurring regulatory reports.",
    solution:
      "Implemented an intelligent classification pipeline integrated with existing ITSM tools, complete with human-in-the-loop review and automated audit trails.",
    outcomes: [
      { value: "62%", label: "Less manual triage" },
      { value: "96%", label: "Routing accuracy" },
      { value: "3.5x", label: "Faster audit prep" },
    ],
    tech: ["Python", "FastAPI", "React", "PostgreSQL", "Azure OpenAI"],
  },
  {
    slug: "cargolink-cloud-devops-migration",
    primaryCategory: "cloud-solutions",
    categories: ["cloud-solutions", "enterprise-software", "b2b"],
    year: "2025",
    client: "CargoLink Logistics",
    title: "Zero-downtime AWS migration & automated CI/CD",
    tags: ["Cloud & DevOps", "Terraform"],
    image: "/images/portfolio/sharepoint-migration.png",
    industry: "Supply Chain & Fleet",
    description:
      "Migrated on-premise monolithic workloads to containerized cloud infrastructure with automated deployments and 24/7 observability.",
    challenge:
      "Manual server deployments caused weekend maintenance windows, inconsistent staging environments, and rising infrastructure overhead.",
    solution:
      "Containerized core services using infrastructure-as-code, introduced canary CI/CD pipelines, and rolled out centralized telemetry and alerting.",
    outcomes: [
      { value: "65%", label: "Faster releases" },
      { value: "34%", label: "Lower cloud spend" },
      { value: "0", label: "Release outages" },
    ],
    tech: ["Kubernetes", "Terraform", "Docker", "GitHub Actions", "Datadog"],
  },
  {
    slug: "omnitrade-b2b-commerce-platform",
    primaryCategory: "e-commerce",
    categories: ["e-commerce", "web-development", "enterprise-software", "b2b"],
    year: "2025",
    client: "OmniTrade Wholesale",
    title: "Real-time B2B ordering portal synced with regional ERPs",
    tags: ["E-commerce", "Web Platform", "ERP Sync"],
    image: "/images/portfolio/job-portal-website.png",
    industry: "Retail & Distribution",
    description:
      "A high-throughput B2B procurement platform featuring tiered contract pricing, live warehouse stock visibility, and automated ERP sync.",
    challenge:
      "Wholesale buyers had to email account reps for custom pricing and live stock checks, slowing down bulk reorders and fulfillment.",
    solution:
      "Built a self-service B2B commerce portal connected via event-driven webhooks to regional warehouses for instant inventory and invoice tracking.",
    outcomes: [
      { value: "31%", label: "More repeat orders" },
      { value: "99.6%", label: "Stock sync accuracy" },
      { value: "180+", label: "Connected depots" },
    ],
    tech: ["Next.js", "Go", "Redis", "PostgreSQL", "Kafka"],
  },
  {
    slug: "shieldgrid-zero-trust-security",
    primaryCategory: "cybersecurity",
    categories: ["cybersecurity", "cloud-solutions", "fintech", "saas"],
    year: "2025",
    client: "ShieldGrid FinServ",
    title: "Zero-trust SSO, API gateway & SOC 2 readiness",
    tags: ["Cybersecurity", "Cloud", "Compliance"],
    image: "/images/portfolio/sharepoint-power-platform.png",
    industry: "Banking & Insurance",
    description:
      "Hardened customer-facing APIs and internal consoles with centralized SSO, granular RBAC, automated security scanning, and audit logging.",
    challenge:
      "Rapid product growth left multiple internal tools with inconsistent authentication rules and manual access provisioning prior to enterprise audits.",
    solution:
      "Deployed an enterprise API gateway with centralized identity federation, secrets management, WAF rules, and automated compliance checks in CI.",
    outcomes: [
      { value: "100%", label: "Audit readiness" },
      { value: "85%", label: "Faster security reviews" },
      { value: "24/7", label: "Threat telemetry" },
    ],
    tech: ["Okta OIDC", "Kong Gateway", "HashiCorp Vault", "AWS WAF", "SonarQube"],
  },
  {
    slug: "humanridge-workforce-hrms",
    primaryCategory: "enterprise-software",
    categories: ["enterprise-software", "web-development", "saas", "b2b"],
    year: "2025",
    client: "Humanridge People",
    title: "Connected HRMS suite for workforce & payroll operations",
    tags: ["SaaS", "Web App", "Analytics"],
    image: "/images/portfolio/hrms-app-services.png",
    industry: "Human Resources",
    description:
      "A unified HR management workspace covering employee records, performance reviews, leave workflows, and live workforce analytics.",
    challenge:
      "HR teams juggled separate tools for onboarding, attendance, and appraisals, resulting in duplicated data entry and low employee adoption.",
    solution:
      "Designed and engineered a clean modular HR platform with self-service employee dashboards, automated review cycles, and executive reporting.",
    outcomes: [
      { value: "3x", label: "Faster onboarding" },
      { value: "94%", label: "Employee adoption" },
      { value: "12hrs", label: "Saved weekly per HR" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind", "AWS"],
  },
  {
    slug: "pharmacart-on-demand-delivery",
    primaryCategory: "e-commerce",
    categories: ["e-commerce", "mobile-applications", "healthcare"],
    year: "2024",
    client: "PharmaCart Health",
    title: "On-demand pharmacy ordering & live delivery tracking",
    tags: ["E-commerce", "Mobile App", "Payments"],
    image: "/images/portfolio/medicine-delivery-app.png",
    industry: "Healthcare Commerce",
    description:
      "A consumer pharmacy marketplace pairing prescription uploads, instant catalog search, and real-time courier tracking.",
    challenge:
      "Customers needed a trustworthy mobile checkout flow for recurring prescriptions and same-day doorstep delivery.",
    solution:
      "Crafted an intuitive mobile-first shopping experience with verified pharmacist review queues, saved refills, and live order telemetry.",
    outcomes: [
      { value: "52%", label: "Higher checkout rate" },
      { value: "28min", label: "Avg dispatch time" },
      { value: "4.8★", label: "Store rating" },
    ],
    tech: ["React Native", "TypeScript", "Stripe", "Node.js", "Redis"],
  },
  {
    slug: "fitpulse-wearable-ai-coach",
    primaryCategory: "mobile-applications",
    categories: ["mobile-applications", "ai-data", "healthcare"],
    year: "2024",
    client: "FitPulse AI",
    title: "Wearable biometric sync & adaptive AI training app",
    tags: ["Mobile App", "AI & Data", "UX Design"],
    image: "/images/portfolio/fitness-app.png",
    industry: "Health & Fitness",
    description:
      "A connected fitness companion translating wearable telemetry into personalized recovery insights and daily coaching.",
    challenge:
      "Fitness enthusiasts were overwhelmed by raw sensor charts without clear, actionable guidance tailored to their recovery state.",
    solution:
      "Built a sleek mobile app integrating Apple Health and wearable streams with an AI coaching engine that adapts daily targets automatically.",
    outcomes: [
      { value: "78%", label: "30-day retention" },
      { value: "120K+", label: "Workouts logged" },
      { value: "<0.8s", label: "Sync latency" },
    ],
    tech: ["React Native", "Python", "TensorFlow Lite", "GraphQL", "GCP"],
  },
  {
    slug: "worklink-team-collaboration-hub",
    primaryCategory: "web-development",
    categories: ["web-development", "cloud-solutions", "saas", "b2b"],
    year: "2024",
    client: "WorkLink Cloud",
    title: "Real-time workspace uniting projects, docs & team chat",
    tags: ["Web App", "Collaboration", "Cloud"],
    image: "/images/portfolio/team-collaboration-app.png",
    industry: "Enterprise Productivity",
    description:
      "A fast, keyboard-first collaboration platform bringing distributed product teams, sprint boards, and async updates into one place.",
    challenge:
      "Remote teams lost context across fragmented chat threads, spreadsheets, and project trackers.",
    solution:
      "Architected a real-time collaborative web app powered by WebSockets, conflict-free document syncing, and instant global search.",
    outcomes: [
      { value: "45%", label: "Fewer status calls" },
      { value: "99.98%", label: "Sync reliability" },
      { value: "25ms", label: "Realtime latency" },
    ],
    tech: ["React", "WebSockets", "Go", "Elasticsearch", "Docker"],
  },
  {
    slug: "terraform-smart-timesheet-suite",
    primaryCategory: "web-development",
    categories: ["web-development", "enterprise-software", "saas"],
    year: "2024",
    client: "Terraform Digital",
    title: "Automated project time tracking & executive reporting",
    tags: ["Web Platform", "Automation", "Reporting"],
    image: "/images/portfolio/terraform-timesheet.png",
    industry: "Information Technology",
    description:
      "Streamlined engineering timesheets, client billing approvals, and utilization forecasting inside a frictionless web workspace.",
    challenge:
      "Consultants delayed logging billable hours in legacy ERP forms, causing end-of-month invoicing bottlenecks.",
    solution:
      "Designed a one-click weekly logging interface with calendar sync, automated manager approvals, and instant client billing exports.",
    outcomes: [
      { value: "98%", label: "On-time submissions" },
      { value: "4x", label: "Faster billing close" },
      { value: "100%", label: "Audit visibility" },
    ],
    tech: ["React", "TypeScript", "Microsoft 365", "Node.js", "PostgreSQL"],
  },
  {
    slug: "edupath-career-mentoring-portal",
    primaryCategory: "ai-data",
    categories: ["ai-data", "web-development", "saas"],
    year: "2024",
    client: "EduPath Guidance",
    title: "AI-guided student career mapping & mentor marketplace",
    tags: ["Web Platform", "AI Matching", "Analytics"],
    image: "/images/portfolio/career-counseling-portal.png",
    industry: "Education Technology",
    description:
      "A digital mentoring platform helping students assess strengths, match with industry coaches, and track learning milestones.",
    challenge:
      "Universities lacked scalable tools to pair thousands of students with relevant career mentors and track placement readiness.",
    solution:
      "Built an interactive assessment and mentor-matching portal with live session scheduling, progress analytics, and automated feedback loops.",
    outcomes: [
      { value: "3.2x", label: "Mentor bookings" },
      { value: "89%", label: "Student satisfaction" },
      { value: "50+", label: "Partner campuses" },
    ],
    tech: ["React", "Python", "PostgreSQL", "WebRTC", "AWS"],
  },
];

const SNEAK_PREVIEW_CARDS = [
  {
    src: "/images/portfolio/data-analytics-website.png",
    alt: "Enterprise analytics dashboard preview",
    reverse: false,
  },
  {
    src: "/images/portfolio/health-mobile-app.png",
    alt: "Healthcare mobile application preview",
    reverse: true,
  },
  {
    src: "/images/portfolio/team-collaboration-app.png",
    alt: "Collaborative team workspace preview",
    reverse: false,
  },
  {
    src: "/images/portfolio/job-portal-website.png",
    alt: "B2B commerce and portal preview",
    reverse: true,
  },
  {
    src: "/images/portfolio/fitness-app.png",
    alt: "Wearable AI companion app preview",
    reverse: false,
  },
  {
    src: "/images/portfolio/sharepoint-power-platform.png",
    alt: "Cloud workflow automation preview",
    reverse: true,
  },
  {
    src: "/images/portfolio/career-counseling-portal.png",
    alt: "AI mentoring portal preview",
    reverse: false,
  },
];

function QuoteMarkIcon() {
  return (
    <svg
      width="38"
      height="28"
      viewBox="0 0 38 28"
      fill="currentColor"
      aria-hidden="true"
      className="pf-inline-quote-mark"
    >
      <path d="M15.4 0C6.8 2.9 1.3 9.7 1.3 18.2 1.3 23.8 5 27.6 9.8 27.6c4.3 0 7.6-3.2 7.6-7.4 0-4.1-3-7.1-7-7.1-1 0-1.9.2-2.6.5.8-4 3.8-7.4 8.7-9.3L15.4 0Zm21.2 0C28 2.9 22.5 9.7 22.5 18.2c0 5.6 3.7 9.4 8.5 9.4 4.3 0 7.6-3.2 7.6-7.4 0-4.1-3-7.1-7-7.1-1 0-1.9.2-2.6.5.8-4 3.8-7.4 8.7-9.3L36.6 0Z" />
    </svg>
  );
}

function ProjectCard({ project }) {
  const visibleTags = project.tags.slice(0, 2);
  const extraTags = project.tags.slice(2);

  return (
    <div className="pf-card-wrap">
      <Link
        to={`/portfolio/${project.primaryCategory}/${project.slug}`}
        className="pf-card"
        data-cursor="arrow"
      >
        <div className="pf-card-media-box">
          <div className="pf-card-drawer">
            <InvertedCorner position="tl" className="pf-drawer-corner-l" />
            <InvertedCorner position="tl" className="pf-drawer-corner-b" />

            {visibleTags.map((tag) => (
              <span key={tag} className="pf-drawer-tag">
                {tag}
              </span>
            ))}

            {extraTags.map((tag) => (
              <span key={tag} className="pf-drawer-tag is-desktop-only">
                {tag}
              </span>
            ))}

            {extraTags.length > 0 && (
              <span className="pf-drawer-extra">+ {extraTags.length}</span>
            )}
          </div>

          <div className="pf-card-media">
            <div className="pf-card-media-scale">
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
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </div>

        <div className="pf-card-meta">
          <span>{project.year}</span>
          <span className="mbs-dot" aria-hidden="true" />
          <span>{project.client}</span>
        </div>

        <h2 className="pf-card-title">{project.title}</h2>
      </Link>
    </div>
  );
}

function ProjectDetailView({ project }) {
  const currentIndex = PORTFOLIO_PROJECTS.findIndex(
    (item) => item.slug === project.slug
  );
  const nextProject =
    PORTFOLIO_PROJECTS[(currentIndex + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <div className="pf-page">
      <section className="pf-detail-section">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="pf-detail-topbar">
              <Link to="/portfolio" className="pf-detail-back mbs-link">
                <ArrowLeft size={15} /> Back to our work
              </Link>

              <div className="pf-detail-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="pf-drawer-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pf-detail-meta">
              <span>{project.year}</span>
              <span className="mbs-dot" aria-hidden="true" />
              <span>{project.client}</span>
              <span className="mbs-dot" aria-hidden="true" />
              <span>{project.industry}</span>
            </div>

            <h1 className="pf-detail-title">{project.title}</h1>
            <p className="pf-detail-summary">{project.description}</p>

            <div className="pf-detail-hero-media">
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
                <img src={project.image} alt={project.title} />
              )}
            </div>

            <div className="pf-detail-grid">
              <div className="pf-detail-specs">
                <div className="pf-detail-spec-row">
                  <span>Client</span>
                  <strong>{project.client}</strong>
                </div>
                <div className="pf-detail-spec-row">
                  <span>Industry</span>
                  <strong>{project.industry}</strong>
                </div>
                <div className="pf-detail-spec-row">
                  <span>Year</span>
                  <strong>{project.year}</strong>
                </div>
                <div className="pf-detail-spec-row">
                  <span>Tech Stack</span>
                  <strong>{project.tech.join(" · ")}</strong>
                </div>
              </div>

              <div className="pf-detail-story">
                <h2>The Challenge</h2>
                <p>{project.challenge}</p>

                <h2>Our Solution</h2>
                <p>{project.solution}</p>

                <h2>Measurable Outcomes</h2>
                <div className="pf-detail-outcomes">
                  {project.outcomes.map((outcome) => (
                    <div
                      key={outcome.label}
                      className="pf-detail-outcome-card"
                    >
                      <strong>{outcome.value}</strong>
                      <span>{outcome.label}</span>
                    </div>
                  ))}
                </div>

                <div className="pf-detail-actions">
                  <GooeyButton to="/project-planner" variant="lime">
                    Start a project like this
                  </GooeyButton>

                  {nextProject && (
                    <Link
                      to={`/portfolio/${nextProject.primaryCategory}/${nextProject.slug}`}
                      className="mbs-link"
                    >
                      Next: {nextProject.client} <ArrowUpRight size={15} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Portfolio() {
  const { category, projectSlug } = useParams();
  const sneakRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const normalizedCategory = category
    ? CATEGORY_ALIASES[category] || category
    : "all";

  const categoriesWithCounts = useMemo(
    () =>
      CATEGORY_DEFS.map((cat) => ({
        ...cat,
        count:
          cat.slug === "all"
            ? PORTFOLIO_PROJECTS.length
            : PORTFOLIO_PROJECTS.filter((p) =>
                p.categories.includes(cat.slug)
              ).length,
      })),
    []
  );

  const filteredProjects = useMemo(() => {
    if (normalizedCategory === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) =>
      project.categories.includes(normalizedCategory)
    );
  }, [normalizedCategory]);

  const leftColumnProjects = useMemo(
    () => filteredProjects.filter((_, index) => index % 2 === 0),
    [filteredProjects]
  );

  const rightColumnProjects = useMemo(
    () => filteredProjects.filter((_, index) => index % 2 === 1),
    [filteredProjects]
  );

  if (projectSlug) {
    const matchedProject = PORTFOLIO_PROJECTS.find(
      (item) => item.slug === projectSlug
    );
    if (matchedProject) {
      return <ProjectDetailView project={matchedProject} />;
    }
  }

  const handleSneakMouseMove = (event) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = sneakRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(relX * 26),
      y: Math.round(relY * 26),
    });
  };

  const resetParallax = () => setParallax({ x: 0, y: 0 });

  return (
    <div className="pf-page">
      {/* =========================================
          SECTION 1 & 2: TOP CATEGORY CLOUD + 2-COL STAGGERED WORK GRID
         ========================================= */}
      <section className="pf-top-section">
        <div className="mbs-container">
          <div className="mbs-pad">
            {/* Editorial Category Cloud */}
            <div className="pf-cat-header">
              <h1 className="pf-cat-eyebrow">
                <span className="mbs-dot" aria-hidden="true" />
                <span>Our Work</span>
              </h1>

              <ul className="pf-cat-list" aria-label="Filter projects by category">
                {categoriesWithCounts.map((item) => {
                  const isActive = normalizedCategory === item.slug;
                  return (
                    <li key={item.slug} className="pf-cat-item">
                      <Link
                        to={
                          item.slug === "all"
                            ? "/portfolio"
                            : `/portfolio/${item.slug}`
                        }
                        className={`pf-cat-link ${isActive ? "is-active" : ""}`}
                      >
                        <span className="pf-cat-name">{item.name}</span>
                        <span className="pf-cat-count">{item.count}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 2-Column Staggered Editorial Project Grid */}
            {filteredProjects.length > 0 ? (
              <div className="pf-grid-columns">
                <div className="pf-grid-col">
                  {leftColumnProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>

                <div className="pf-grid-col">
                  {/* Inline Testimonial Quote offsetting Right Column */}
                  <div className="pf-inline-quote">
                    <div className="pf-inline-quote-inner">
                      <QuoteMarkIcon />
                      <h2 className="pf-inline-quote-text">
                        Firevy turns complex engineering challenges into crisp,
                        reliable products that our teams actually love using.
                      </h2>
                      <div className="pf-inline-quote-author">
                        <div className="pf-inline-quote-avatar" aria-hidden="true">
                          A
                        </div>
                        <div>
                          <div className="pf-inline-quote-name">
                            Arjun Mehta
                          </div>
                          <div className="pf-inline-quote-company">
                            NexaFlow Systems
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {rightColumnProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="pf-empty">
                <h2>No projects in this category yet</h2>
                <p>
                  Explore our complete archive of enterprise platforms, mobile
                  apps, and cloud builds.
                </p>
                <GooeyButton to="/portfolio" variant="lime">
                  View all projects
                </GooeyButton>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: DUAL-ROW GIANT MARQUEE ("Let's work together.")
         ========================================= */}
      <section className="pf-marquee-section" aria-label="Start a project">
        <div className="pf-marquee-row is-forward">
          {[0, 1].map((dup) => (
            <div
              key={`row1-${dup}`}
              className="pf-marquee-group"
              aria-hidden={dup === 1}
            >
              {[0, 1, 2].map((item) => (
                <Link
                  key={`r1-${dup}-${item}`}
                  to="/contact"
                  className="pf-marquee-link"
                  data-cursor="arrow"
                >
                  <span className="pf-marquee-text">
                    Let&apos;s work together.
                  </span>
                  <span className="pf-marquee-mobile-arrow" aria-hidden="true">
                    <ArrowUpRight size={24} />
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="pf-marquee-row is-reverse">
          {[0, 1].map((dup) => (
            <div
              key={`row2-${dup}`}
              className="pf-marquee-group"
              aria-hidden={dup === 1}
            >
              {[0, 1, 2].map((item) => (
                <Link
                  key={`r2-${dup}-${item}`}
                  to="/contact"
                  className="pf-marquee-link"
                  data-cursor="arrow"
                >
                  <span className="pf-marquee-text">
                    Let&apos;s work together.
                  </span>
                  <span className="pf-marquee-mobile-arrow" aria-hidden="true">
                    <ArrowUpRight size={24} />
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* =========================================
          SECTION 4: SCATTERED FLOATING PREVIEWS PARALLAX STAGE
         ========================================= */}
      <section
        ref={sneakRef}
        className="pf-sneak-section"
        onMouseMove={handleSneakMouseMove}
        onMouseLeave={resetParallax}
      >
        {SNEAK_PREVIEW_CARDS.map((card, index) => {
          const factor = card.reverse ? -1 : 1;
          return (
            <div
              key={card.src}
              className={`pf-sneak-card pf-sneak-card-${index + 1}`}
              style={{
                transform: `translate3d(${parallax.x * factor}px, ${
                  parallax.y * factor
                }px, 0)`,
              }}
              aria-hidden="true"
            >
              <img src={card.src} alt={card.alt} loading="lazy" />
            </div>
          );
        })}

        <div className="pf-sneak-center">
          <h2 className="pf-sneak-heading">
            Fresh builds we&apos;re
            <br />
            crafting right now
          </h2>
          <p className="pf-sneak-subtitle">
            Behind the scenes — sneak peeks from the Firevy studio
          </p>
          <GooeyButton to="/contact" variant="lime">
            Start your project
          </GooeyButton>
        </div>
      </section>
    </div>
  );
}
