import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  Layers3,
  Lightbulb,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import StudioSlider from "../components/services/StudioSlider";
import "../styles/ServicesPage.css";
import "../styles/Portfolio.css";

/* =========================================================
   PROJECT DATA
   ========================================================= */

const projects = [
  {
    id: 1,
    slug: "terraform-timesheet-application",
    title: "Terraform Timesheet Application",
    category: "Enterprise Software",
    industry: "Information Technology",
    type: "Web Application",
    description:
      "A timesheet management solution designed to simplify time tracking, approvals, reporting, and day-to-day workforce operations.",
    tags: ["Workflow Automation", "Reporting", "Web App"],
    icon: Layers3,
    image: "/images/portfolio/terraform-timesheet.png",
    number: "01",
  },
  {
    id: 2,
    slug: "job-portal-website-development",
    title: "Job Portal Website Development",
    category: "Web Development",
    industry: "Human Resources",
    type: "Web Platform",
    description:
      "A recruitment platform that helps employers publish opportunities and enables candidates to discover and apply for relevant jobs.",
    tags: ["Job Search", "Recruitment", "Web Platform"],
    icon: Building2,
    image: "/images/portfolio/job-portal-website.png",
    number: "02",
  },
  {
    id: 3,
    slug: "career-counseling-portal",
    title: "Career Counseling Portal",
    category: "Web Development",
    industry: "Human Resources",
    type: "Web Portal",
    description:
      "A digital career guidance experience connecting people with career resources, counseling, and professional development support.",
    tags: ["Career Guidance", "Portal", "User Experience"],
    icon: BrainCircuit,
    image: "/images/portfolio/career-counseling-portal.png",
    number: "03",
  },
  {
    id: 4,
    slug: "performance-appraisal-system",
    title: "Performance Appraisal System",
    category: "Enterprise Software",
    industry: "Information Technology",
    type: "Management System",
    description:
      "A structured performance management system to support employee reviews, evaluation workflows, and performance visibility.",
    tags: ["HRMS", "Analytics", "Automation"],
    icon: Layers3,
    image: "/images/portfolio/performance-appraisal.png",
    number: "04",
  },
  {
    id: 5,
    slug: "job-finder-app-development",
    title: "Job Finder App Development",
    category: "Mobile Applications",
    industry: "Human Resources",
    type: "Mobile App",
    description:
      "A mobile-first job discovery experience that makes it easier for candidates to explore roles and manage applications.",
    tags: ["Mobile", "Job Discovery", "Applications"],
    icon: Smartphone,
    image: "/images/portfolio/job-finder-app.png",
    number: "05",
  },
  {
    id: 6,
    slug: "data-and-analytics-website",
    title: "Data And Analytics Website",
    category: "AI & Data",
    industry: "Information Technology",
    type: "Analytics Platform",
    description:
      "A data-focused digital platform presenting analytics capabilities, reporting workflows, and actionable business information.",
    tags: ["Data Analytics", "Dashboards", "Insights"],
    icon: BrainCircuit,
    image: "/images/portfolio/data-analytics-website.png",
    number: "06",
  },
  {
    id: 7,
    slug: "hrms-app-development-services",
    title: "HRMS App Development Services",
    category: "Enterprise Software",
    industry: "Human Resources",
    type: "Enterprise App",
    description:
      "A human resource management experience supporting core employee and organizational processes.",
    tags: ["HRMS", "Employee Management", "Enterprise"],
    icon: Building2,
    image: "/images/portfolio/hrms-app-services.png",
    number: "07",
  },
  {
    id: 8,
    slug: "team-collaboration-app",
    title: "Team Collaboration App",
    category: "Mobile Applications",
    industry: "Information Technology",
    type: "Collaboration App",
    description:
      "A collaborative digital workspace concept focused on helping teams communicate and coordinate their work.",
    tags: ["Collaboration", "Productivity", "Mobile"],
    icon: Smartphone,
    image: "/images/portfolio/team-collaboration-app.png",
    number: "08",
  },
  {
    id: 9,
    slug: "sharepoint-migration",
    title: "SharePoint Migration",
    category: "Cloud Solutions",
    industry: "Information Technology",
    type: "Cloud Solution",
    description:
      "A SharePoint migration project focused on moving business content and collaboration workflows to a modern environment.",
    tags: ["SharePoint", "Migration", "Microsoft 365"],
    icon: Cloud,
    image: "/images/portfolio/sharepoint-migration.png",
    number: "09",
  },
  {
    id: 10,
    slug: "sharepoint-power-platform",
    title: "SharePoint Power Platform",
    category: "Cloud Solutions",
    industry: "Information Technology",
    type: "Business Automation",
    description:
      "A business solution combining SharePoint and Power Platform capabilities to support connected digital workflows.",
    tags: ["Power Platform", "SharePoint", "Automation"],
    icon: Code2,
    image: "/images/portfolio/sharepoint-power-platform.png",
    number: "10",
  },
  {
    id: 11,
    slug: "fitness-app-development",
    title: "Fitness App Development",
    category: "Mobile Applications",
    industry: "Healthcare",
    type: "Mobile App",
    description:
      "A fitness application concept designed around accessible digital experiences for health and activity-related journeys.",
    tags: ["Fitness", "Mobile", "Wellness"],
    icon: Smartphone,
    image: "/images/portfolio/fitness-app.png",
    number: "11",
  },
  {
    id: 12,
    slug: "covid-tracking-app",
    title: "COVID Tracking App",
    category: "Mobile Applications",
    industry: "Healthcare",
    type: "Mobile App",
    description:
      "A mobile application project focused on presenting COVID-related tracking information in a clear digital experience.",
    tags: ["Healthcare", "Tracking", "Mobile"],
    icon: Smartphone,
    image: "/images/portfolio/covid-tracking-app.png",
    number: "12",
  },
  {
    id: 13,
    slug: "health-mobile-app-development",
    title: "Health Mobile App Development",
    category: "Mobile Applications",
    industry: "Healthcare",
    type: "Mobile App",
    description:
      "A healthcare-focused mobile experience designed to make health-related information and services easier to access.",
    tags: ["Healthcare", "Mobile", "Digital Experience"],
    icon: Smartphone,
    image: "/images/portfolio/health-mobile-app.png",
    number: "13",
  },
  {
    id: 14,
    slug: "adani-health-and-safety-app",
    title: "Adani Health And Safety-App",
    category: "Enterprise Software",
    industry: "Enterprise",
    type: "Safety Application",
    description:
      "A workplace health and safety application project for supporting digital safety-related processes.",
    tags: ["Safety", "Enterprise", "Application"],
    icon: Building2,
    image: "/images/portfolio/adani-health-safety-app.png",
    number: "14",
  },
  {
    id: 15,
    slug: "medicine-delivery-app",
    title: "Medicine Delivery App",
    category: "E-commerce",
    industry: "Healthcare",
    type: "Commerce App",
    description:
      "A medicine delivery application concept focused on a convenient digital ordering and delivery journey.",
    tags: ["E-commerce", "Healthcare", "Delivery"],
    icon: ShoppingBag,
    image: "/images/portfolio/medicine-delivery-app.png",
    number: "15",
  },
];

/* =========================================================
   CATEGORY & EDITORIAL CONFIGURATION
   ========================================================= */

const categoryPages = {
  "web-development": {
    title: "Web Development",
    eyebrow: "Digital Experiences",
    heading: "Websites and platforms built for your next stage of growth.",
    description:
      "We create responsive websites, business portals, and powerful web platforms that help organizations deliver better digital experiences.",
    intro:
      "From business websites to feature-rich platforms, our web development work brings together usability, performance, and thoughtful engineering.",
    icon: Code2,
    benefits: [
      {
        icon: Lightbulb,
        title: "User-focused design",
        description:
          "Clear interfaces designed around real user needs and business goals.",
      },
      {
        icon: Zap,
        title: "Performance-driven",
        description:
          "Responsive and reliable experiences built for modern devices.",
      },
      {
        icon: ShieldCheck,
        title: "Built to grow",
        description:
          "Flexible web solutions designed to support future improvements.",
      },
    ],
  },
  "mobile-applications": {
    title: "Mobile Applications",
    eyebrow: "Mobile Innovation",
    heading: "Mobile experiences that keep your business connected.",
    description:
      "We build intuitive mobile application experiences that make services, information, and everyday tasks accessible on the move.",
    intro:
      "Our mobile application projects focus on convenience, usability, and experiences that help people connect with digital services.",
    icon: Smartphone,
    benefits: [
      {
        icon: Smartphone,
        title: "Mobile-first experiences",
        description:
          "Interfaces designed around the way people use their mobile devices.",
      },
      {
        icon: Zap,
        title: "Smooth interactions",
        description:
          "Thoughtful application flows that make everyday tasks easier.",
      },
      {
        icon: ShieldCheck,
        title: "Reliable foundations",
        description:
          "Structured application experiences designed with reliability in mind.",
      },
    ],
  },
  "enterprise-software": {
    title: "Enterprise Software",
    eyebrow: "Business Technology",
    heading: "Smarter software for complex business operations.",
    description:
      "We develop business applications and enterprise systems that help teams manage workflows, improve visibility, and simplify operations.",
    intro:
      "Enterprise software should make work clearer, not more complicated. Our projects focus on practical systems for people, processes, and organizations.",
    icon: Building2,
    benefits: [
      {
        icon: Layers3,
        title: "Connected workflows",
        description:
          "Bring business activities and operational processes into structured systems.",
      },
      {
        icon: BrainCircuit,
        title: "Better visibility",
        description:
          "Support informed decisions with organized information and reporting.",
      },
      {
        icon: ShieldCheck,
        title: "Business-ready systems",
        description:
          "Solutions designed around organizational needs and operational reliability.",
      },
    ],
  },
  "ai-data": {
    title: "AI & Data",
    eyebrow: "Intelligence & Insights",
    heading: "Turn business information into meaningful insights.",
    description:
      "We create data-focused digital experiences that help businesses organize information, understand performance, and make informed decisions.",
    intro:
      "Useful data experiences make complex information easier to understand. We focus on presenting insights through clear digital platforms and reporting experiences.",
    icon: BrainCircuit,
    benefits: [
      {
        icon: BrainCircuit,
        title: "Data-driven thinking",
        description:
          "Structure information to make business insights easier to explore.",
      },
      {
        icon: Layers3,
        title: "Clear reporting",
        description:
          "Present important information through organized digital experiences.",
      },
      {
        icon: Zap,
        title: "Actionable insights",
        description:
          "Help teams move from information toward better-informed decisions.",
      },
    ],
  },
  "cloud-solutions": {
    title: "Cloud Solutions",
    eyebrow: "Connected Technology",
    heading: "Modern cloud solutions for connected organizations.",
    description:
      "We help businesses modernize collaboration, streamline information access, and connect their digital workflows through cloud technologies.",
    intro:
      "Cloud solutions can make collaboration and information management more accessible. Our work focuses on practical business solutions and connected digital environments.",
    icon: Cloud,
    benefits: [
      {
        icon: Cloud,
        title: "Cloud modernization",
        description:
          "Move toward modern digital environments and connected platforms.",
      },
      {
        icon: Layers3,
        title: "Connected collaboration",
        description:
          "Make business information and workflows easier to access.",
      },
      {
        icon: ShieldCheck,
        title: "Structured migration",
        description:
          "Approach platform transitions with a focus on continuity and organization.",
      },
    ],
  },
  "e-commerce": {
    title: "E-commerce",
    eyebrow: "Digital Commerce",
    heading: "Digital commerce experiences designed around customers.",
    description:
      "We create digital commerce experiences that help customers discover products, explore services, and complete convenient online journeys.",
    intro:
      "A good commerce experience makes every step feel straightforward. We focus on digital journeys that connect product discovery, ordering, and customer convenience.",
    icon: ShoppingBag,
    benefits: [
      {
        icon: ShoppingBag,
        title: "Convenient journeys",
        description:
          "Make product discovery and digital ordering easier to navigate.",
      },
      {
        icon: Smartphone,
        title: "Responsive experiences",
        description:
          "Create shopping experiences that work across modern devices.",
      },
      {
        icon: Zap,
        title: "Simplified interactions",
        description:
          "Keep important customer actions clear and easy to follow.",
      },
    ],
  },
};

const categories = [
  { label: "All Projects", slug: "" },
  { label: "Web Development", slug: "web-development" },
  { label: "Mobile Applications", slug: "mobile-applications" },
  { label: "Enterprise Software", slug: "enterprise-software" },
  { label: "AI & Data", slug: "ai-data" },
  { label: "Cloud Solutions", slug: "cloud-solutions" },
  { label: "E-commerce", slug: "e-commerce" },
];

const heroPrinciples = [
  { number: "01", label: "Thoughtful design" },
  { number: "02", label: "Reliable engineering" },
  { number: "03", label: "Business impact" },
];

const portfolioMeta = [
  {
    label: "Practices",
    value: "Web, Mobile, Enterprise, Cloud, AI & Commerce",
  },
  {
    label: "Industries",
    value: "Healthcare, HR, Information Technology & Enterprise",
  },
  {
    label: "Approach",
    value: "Human-Centric UX & ISO 27001:2013 Engineering",
  },
];

const portfolioMetrics = [
  { value: "15", label: "Featured digital case studies" },
  { value: "06", label: "Core technology practices" },
  { value: "04", label: "Focused delivery stages" },
];

const approachSteps = [
  {
    number: "01",
    title: "Understand",
    summary: "We learn about your goals, users, and operational challenges.",
    detail:
      "Every build starts with listening—mapping real workflows, technical constraints, and measurable outcomes before writing code.",
    focus: "Discovery & Alignment",
  },
  {
    number: "02",
    title: "Design",
    summary: "We shape a clear, intuitive, and considered digital experience.",
    detail:
      "Structured wireframes, design systems, and user journeys turn complex requirements into products people enjoy using.",
    focus: "UX & Visual Systems",
  },
  {
    number: "03",
    title: "Build",
    summary: "We engineer, test, and refine reliable software for real use.",
    detail:
      "Clean, modular codebases paired with thorough QA and security reviews ensure every release performs dependably at scale.",
    focus: "Engineering & Quality",
  },
  {
    number: "04",
    title: "Improve",
    summary: "We help your solution adapt, scale, and evolve over time.",
    detail:
      "Launch is just the beginning—we stay engaged with analytics, performance monitoring, and iterative enhancements.",
    focus: "Support & Evolution",
  },
];

const portfolioPillars = [
  {
    number: "01",
    title: "User-first craft",
    desc: "Every platform is shaped around the everyday people who rely on it—reducing friction and elevating clarity.",
  },
  {
    number: "02",
    title: "Scalable foundations",
    desc: "Maintainable architecture designed to handle growing teams, data volumes, and evolving workflows.",
  },
  {
    number: "03",
    title: "Domain clarity",
    desc: "From healthcare and HR to enterprise operations, we tailor technology to real industry workflows.",
  },
  {
    number: "04",
    title: "Long-term evolution",
    desc: "Dependable post-launch refinement so digital products keep delivering value long after release.",
  },
];

const portfolioDomains = [
  "Enterprise Software",
  "Web Development",
  "Mobile Applications",
  "AI & Data",
  "Cloud Solutions",
  "E-commerce",
  "Healthcare",
  "Human Resources",
];

/* =========================================================
   REUSABLE EDITORIAL BUILDING BLOCKS
   ========================================================= */

function PortfolioLabel({ children }) {
  return (
    <div className="pf-label">
      <span className="pf-dot" aria-hidden="true" />
      {children}
    </div>
  );
}

function ProjectCard({ project, index = 0 }) {
  const ProjectIcon = project.icon;

  return (
    <motion.article
      className="pf-project-card"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.04 }}
    >
      <Link to={`/portfolio/${project.slug}`} className="pf-project-media">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
        />
        <div className="pf-project-media-top">
          <span className="pf-project-num">{project.number}</span>
          <span className="pf-project-icon" aria-hidden="true">
            <ProjectIcon size={16} />
          </span>
        </div>
      </Link>

      <div className="pf-project-body">
        <div className="pf-project-meta">
          <span className="pf-project-cat">{project.category}</span>
          <span className="pf-project-ind">{project.industry}</span>
        </div>

        <h3>
          <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
        </h3>

        <p>{project.description}</p>

        <div className="pf-row-chips" style={{ marginBottom: 18 }}>
          {project.tags.map((tag) => (
            <span className="pf-focus-chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="pf-project-foot">
          <Link to={`/portfolio/${project.slug}`} className="pf-text-link">
            View project <ArrowUpRight size={15} />
          </Link>
          <Link to="/contact" className="pf-text-link">
            Discuss similar
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function PortfolioApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="pf-approach" id="portfolio-approach">
      <div className="pf-shell">
        <div className="pf-rule" aria-hidden="true" />

        <PortfolioLabel>The Firevy Approach</PortfolioLabel>
        <h2 className="pf-giant-word">Process</h2>

        <div className="pf-approach-body">
          <div className="pf-approach-intro">
            <h3 className="pf-approach-desc">
              Good technology starts with understanding what matters.
            </h3>
            <p className="pf-approach-sub">
              We bring business thinking, user-focused design, and engineering
              together across four focused stages to create digital solutions
              with clear purpose.
            </p>
            <Link className="pf-pill-btn" to="/process">
              Discover our process
              <span className="pf-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          <div className="pf-approach-list" role="list">
            {approachSteps.map((step, index) => {
              const isOpen = activeIndex === index;
              return (
                <motion.div
                  key={step.number}
                  role="listitem"
                  className={`pf-approach-row ${isOpen ? "is-active" : ""}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                >
                  <button
                    type="button"
                    className="pf-approach-trigger"
                    onClick={() => setActiveIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="pf-approach-num">{step.number}</span>
                    <div className="pf-approach-heading">
                      <h3>{step.title}</h3>
                      <p>{step.summary}</p>
                    </div>
                    <span className="pf-approach-toggle" aria-hidden="true">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <div className="pf-approach-panel">
                    <div className="pf-approach-panel-inner">
                      <p>{step.detail}</p>
                      <span className="pf-focus-chip">{step.focus}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioCTA() {
  return (
    <section className="pf-closing" id="portfolio-cta">
      <div className="pf-shell">
        <PortfolioLabel>Have a project in mind?</PortfolioLabel>

        <h2 className="pf-closing-title">
          Let&rsquo;s create something
          <br />
          worth remembering
        </h2>

        <div className="pf-closing-actions">
          <Link className="pf-pill-btn" to="/contact">
            Let&rsquo;s talk
            <span className="pf-pill-icon" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>

          <Link className="pf-text-link" to="/services">
            Explore our services
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MAIN PORTFOLIO COMPONENT
   ========================================================= */

const Portfolio = () => {
  const { category: slug, projectSlug } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const lookupProjectSlug = projectSlug || slug;
  const selectedProject = useMemo(
    () => projects.find((project) => project.slug === lookupProjectSlug),
    [lookupProjectSlug]
  );

  const categoryPage = !selectedProject && slug ? categoryPages[slug] : null;
  const activeCategory = categoryPage?.title || "All Projects";

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All Projects" ||
        project.category === activeCategory;

      const search = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !search ||
        project.title.toLowerCase().includes(search) ||
        project.description.toLowerCase().includes(search) ||
        project.industry.toLowerCase().includes(search) ||
        project.tags.some((tag) => tag.toLowerCase().includes(search));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const handleCategorySelect = (categorySlug) => {
    setSearchTerm("");
    navigate(categorySlug ? `/portfolio/${categorySlug}` : "/portfolio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* =======================================================
     INDIVIDUAL PROJECT DETAIL PAGE
     ======================================================= */

  if (selectedProject) {
    const ProjectIcon = selectedProject.icon;
    const projectCategorySlug = categories.find(
      (category) => category.label === selectedProject.category
    )?.slug;

    const relatedProjects = projects
      .filter((p) => p.slug !== selectedProject.slug)
      .sort((a, b) => {
        const aSame = a.category === selectedProject.category ? 0 : 1;
        const bSame = b.category === selectedProject.category ? 0 : 1;
        return aSame - bSame;
      })
      .slice(0, 3);

    return (
      <div className="portfolio-page">
        <section className="pf-sub-hero">
          <div className="pf-shell">
            <div className="pf-sub-topbar">
              <Link to="/portfolio" className="pf-sub-back">
                <ArrowLeft size={16} /> Back to all projects
              </Link>

              <nav className="pf-sub-nav" aria-label="Portfolio categories">
                {projectCategorySlug && (
                  <Link
                    to={`/portfolio/${projectCategorySlug}`}
                    className="pf-sub-tab is-active"
                  >
                    {selectedProject.category}
                  </Link>
                )}
                <Link to="/portfolio" className="pf-sub-tab">
                  All Projects
                </Link>
              </nav>
            </div>

            <PortfolioLabel>
              {selectedProject.category} · {selectedProject.industry}
            </PortfolioLabel>

            <h1 className="pf-sub-title">{selectedProject.title}</h1>
            <p className="pf-sub-subtitle">
              {selectedProject.type} · Featured project {selectedProject.number}
            </p>
          </div>
        </section>

        <section className="pf-sub-band">
          <div className="pf-shell">
            <div className="pf-detail-grid">
              <motion.div
                className="pf-detail-visual"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} preview`}
                />
                <span className="pf-detail-badge">
                  <ProjectIcon size={16} />
                  {selectedProject.type}
                </span>
              </motion.div>

              <div className="pf-detail-body">
                <blockquote className="pf-leader-quote">
                  {selectedProject.description}
                </blockquote>

                <dl className="pf-meta-list">
                  <div className="pf-meta-row">
                    <dt>Practice</dt>
                    <dd>{selectedProject.category}</dd>
                  </div>
                  <div className="pf-meta-row">
                    <dt>Industry</dt>
                    <dd>{selectedProject.industry}</dd>
                  </div>
                  <div className="pf-meta-row">
                    <dt>Deliverable</dt>
                    <dd>{selectedProject.type}</dd>
                  </div>
                  <div className="pf-meta-row">
                    <dt>Case Study</dt>
                    <dd>Project {selectedProject.number}</dd>
                  </div>
                </dl>

                <div className="pf-row-chips">
                  {selectedProject.tags.map((tag) => (
                    <span className="pf-focus-chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pf-closing-actions">
                  <Link to="/contact" className="pf-pill-btn">
                    Discuss a similar project
                    <span className="pf-pill-icon" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>

                  <Link to="/portfolio" className="pf-text-link">
                    Explore all projects
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pf-sub-band">
          <div className="pf-shell">
            <div className="pf-rule" aria-hidden="true" />
            <PortfolioLabel>More selected work</PortfolioLabel>
            <h2 className="pf-section-title" style={{ marginBottom: 36 }}>
              Related projects.
            </h2>

            <div className="pf-project-grid">
              {relatedProjects.map((project, index) => (
                <ProjectCard
                  project={project}
                  index={index}
                  key={project.id}
                />
              ))}
            </div>
          </div>
        </section>

        <PortfolioCTA />
        <StudioSlider />
      </div>
    );
  }

  /* =======================================================
     DEDICATED CATEGORY PAGE (/portfolio/:category)
     ======================================================= */

  if (categoryPage) {
    const CategoryIcon = categoryPage.icon;

    return (
      <div className="portfolio-page">
        <section className="pf-sub-hero">
          <div className="pf-shell">
            <div className="pf-sub-topbar">
              <Link to="/portfolio" className="pf-sub-back">
                <ArrowLeft size={16} /> All projects
              </Link>

              <nav className="pf-sub-nav" aria-label="Portfolio categories">
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category.slug}
                    className={`pf-sub-tab ${
                      activeCategory === category.label ? "is-active" : ""
                    }`}
                    onClick={() => handleCategorySelect(category.slug)}
                  >
                    {category.label}
                  </button>
                ))}
              </nav>
            </div>

            <PortfolioLabel>{categoryPage.eyebrow}</PortfolioLabel>
            <h1 className="pf-sub-title">{categoryPage.title}</h1>
            <p className="pf-sub-subtitle">{categoryPage.heading}</p>
          </div>
        </section>

        <section className="pf-sub-band">
          <div className="pf-shell">
            <div className="pf-story-grid">
              <aside className="pf-story-aside">
                <PortfolioLabel>Practice overview</PortfolioLabel>
                <h2 className="pf-story-heading">
                  Built around what matters.
                </h2>
                <dl className="pf-meta-list">
                  <div className="pf-meta-row">
                    <dt>Practice</dt>
                    <dd>{categoryPage.title}</dd>
                  </div>
                  <div className="pf-meta-row">
                    <dt>Featured Work</dt>
                    <dd>
                      {String(filteredProjects.length).padStart(2, "0")}{" "}
                      projects
                    </dd>
                  </div>
                  <div className="pf-meta-row">
                    <dt>Standard</dt>
                    <dd>Design, Performance &amp; Reliability</dd>
                  </div>
                </dl>
              </aside>

              <div className="pf-story-main">
                <p className="pf-story-lead">{categoryPage.description}</p>
                <div className="pf-story-note-box">
                  <span className="pf-placeholder-pill">
                    Technology with purpose
                  </span>
                  <p>{categoryPage.intro}</p>
                </div>
              </div>
            </div>

            <div className="pf-brochure-grid">
              {categoryPage.benefits.map((benefit, index) => {
                const BenefitIcon = benefit.icon;
                return (
                  <article className="pf-brochure-card" key={benefit.title}>
                    <div className="pf-brochure-top">
                      <span className="pf-why-num" style={{ marginBottom: 0 }}>
                        0{index + 1}
                      </span>
                      <span className="pf-brochure-tag">
                        <BenefitIcon size={14} />
                        Focus
                      </span>
                    </div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pf-work" id="category-projects">
          <div className="pf-shell">
            <div className="pf-rule" aria-hidden="true" />

            <div className="pf-work-head" style={{ marginTop: 0 }}>
              <div>
                <PortfolioLabel>
                  Our {categoryPage.title} work
                </PortfolioLabel>
                <h2 className="pf-section-title">Selected projects.</h2>
                <p className="pf-work-desc">
                  Explore the projects and digital experiences in this category.
                </p>
              </div>

              <div className="pf-project-count">
                <strong>
                  {String(filteredProjects.length).padStart(2, "0")}
                </strong>
                <span>Projects shown</span>
              </div>
            </div>

            <div className="pf-toolbar">
              <div className="pf-sub-nav" role="group" aria-label="Categories">
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category.slug}
                    className={`pf-sub-tab ${
                      activeCategory === category.label ? "is-active" : ""
                    }`}
                    onClick={() => handleCategorySelect(category.slug)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <label className="pf-search">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  aria-label="Search projects"
                />
              </label>
            </div>

            {filteredProjects.length > 0 ? (
              <div className="pf-project-grid">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    project={project}
                    index={index}
                    key={project.id}
                  />
                ))}
              </div>
            ) : (
              <div className="pf-empty">
                <Search size={28} />
                <h3>No matching projects</h3>
                <p>Try another search term.</p>
                <button
                  type="button"
                  className="pf-pill-btn"
                  onClick={() => setSearchTerm("")}
                >
                  Clear search
                  <span className="pf-pill-icon" aria-hidden="true">
                    <CategoryIcon size={15} />
                  </span>
                </button>
              </div>
            )}
          </div>
        </section>

        <PortfolioApproachSection />
        <PortfolioCTA />
        <StudioSlider />
      </div>
    );
  }

  /* =======================================================
     ALL PROJECTS PAGE (/portfolio)
     ======================================================= */

  return (
    <div className="portfolio-page" id="portfolio">
      {/* SECTION 1: HERO & SHOWCASE BANNER */}
      <section className="pf-hero" id="portfolio-top">
        <div className="pf-shell">
          <PortfolioLabel>Our Portfolio</PortfolioLabel>

          <motion.h1
            className="pf-hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>
              Turning bold ideas
              <br />
            </span>
            <span>
              into meaningful
              <br />
            </span>
            <span>digital experiences</span>
          </motion.h1>

          <div className="pf-hero-split">
            <div className="pf-hero-principles" aria-label="Portfolio values">
              {heroPrinciples.map((item) => (
                <div className="pf-principle-item" key={item.number}>
                  <span className="pf-principle-num">{item.number}</span>
                  <span aria-hidden="true">/</span>
                  <span className="pf-principle-label">{item.label}</span>
                </div>
              ))}
            </div>

            <motion.div
              className="pf-hero-lead-col"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="pf-hero-lead">
                Explore a selection of digital products and technology solutions
                that reflect our approach to thoughtful design and reliable
                engineering.
              </p>
              <p className="pf-hero-body">
                From enterprise workflow platforms and cloud migrations to mobile
                healthcare and recruitment portals, every build is crafted to
                solve real business challenges.
              </p>
              <a className="pf-pill-btn" href="#selected-work">
                Explore our work
                <span className="pf-pill-icon" aria-hidden="true">
                  <ArrowDownRight size={15} />
                </span>
              </a>
            </motion.div>
          </div>

          <motion.div
            className="pf-showcase-frame"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src="/images/team.jpeg"
              alt="Firevy.Co product and engineering studio"
              className="pf-showcase-img"
            />
            <div className="pf-showcase-grid" aria-hidden="true" />
            <div className="pf-showcase-glow" aria-hidden="true" />

            <div className="pf-showcase-top">
              <span className="pf-showcase-tag">
                <i aria-hidden="true" />
                FIREVY.CO / SELECTED WORK
              </span>
              <div className="pf-showcase-pills">
                {categories
                  .filter((c) => c.slug)
                  .map((cat) => (
                    <Link key={cat.slug} to={`/portfolio/${cat.slug}`}>
                      {cat.label}
                    </Link>
                  ))}
              </div>
            </div>

            <div className="pf-showcase-bottom">
              <h2 className="pf-showcase-statement">
                Ideas built for real-world impact.
              </h2>
              <div className="pf-showcase-stamp" aria-hidden="true">
                <span>15 Projects</span>
                <b>
                  Web · Mobile
                  <br />
                  &amp; Cloud
                </b>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: STICKY OVERVIEW & METRICS */}
      <section className="pf-story" id="portfolio-overview">
        <div className="pf-shell">
          <div className="pf-rule" aria-hidden="true" />

          <div className="pf-story-grid">
            <aside className="pf-story-aside">
              <PortfolioLabel>Portfolio at a glance</PortfolioLabel>

              <h2 className="pf-story-heading">
                Technology with
                <br />
                purpose &amp; clarity.
              </h2>

              <dl className="pf-meta-list">
                {portfolioMeta.map((note) => (
                  <div className="pf-meta-row" key={note.label}>
                    <dt>{note.label}</dt>
                    <dd>{note.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <motion.div
              className="pf-story-main"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="pf-story-lead">
                Discover how we turn complex operational challenges into clear,
                dependable digital products that move organizations forward.
              </p>
              <p className="pf-story-copy">
                Each engagement pairs product strategy with clean engineering—whether
                building custom enterprise management systems, modernizing
                Microsoft 365 environments, or launching mobile-first consumer
                platforms.
              </p>

              <div className="pf-story-note-box">
                <span className="pf-placeholder-pill">How we ship</span>
                <p>
                  Our cross-functional teams work directly with stakeholders—keeping
                  architecture transparent, interfaces approachable, and
                  releases dependable from first prototype to scale.
                </p>
              </div>

              <div className="pf-vision-card">
                <h3>Filter by practice or explore everything</h3>
                <p>
                  Browse all 15 featured projects below, filter by practice area,
                  or search by industry and capability to find work closest to
                  what you are building next.
                </p>
              </div>

              <div className="pf-metrics-row" aria-label="Portfolio highlights">
                {portfolioMetrics.map((metric) => (
                  <div className="pf-metric-item" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SELECTED WORK GRID & FILTERS */}
      <section className="pf-work" id="selected-work">
        <div className="pf-shell">
          <div className="pf-rule" aria-hidden="true" />

          <PortfolioLabel>Selected Work</PortfolioLabel>
          <h2 className="pf-giant-word">Portfolio</h2>

          <div className="pf-work-head">
            <div>
              <h3 className="pf-section-title">Explore our projects.</h3>
              <p className="pf-work-desc">
                A look at the platforms, applications, and cloud solutions in
                our portfolio.
              </p>
            </div>

            <div className="pf-project-count">
              <strong>
                {String(filteredProjects.length).padStart(2, "0")}
              </strong>
              <span>Projects shown</span>
            </div>
          </div>

          <div className="pf-toolbar">
            <div
              className="pf-sub-nav"
              role="group"
              aria-label="Portfolio categories"
            >
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.slug}
                  className={`pf-sub-tab ${
                    activeCategory === category.label ? "is-active" : ""
                  }`}
                  onClick={() => handleCategorySelect(category.slug)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <label className="pf-search">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search projects"
              />
            </label>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="pf-project-grid">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  project={project}
                  index={index}
                  key={project.id}
                />
              ))}
            </div>
          ) : (
            <div className="pf-empty">
              <Search size={28} />
              <h3>No matching projects</h3>
              <p>Try another search term or choose a different category.</p>
              <button
                type="button"
                className="pf-pill-btn"
                onClick={() => {
                  setSearchTerm("");
                  handleCategorySelect("");
                }}
              >
                Clear filters
                <span className="pf-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: APPROACH ACCORDION */}
      <PortfolioApproachSection />

      {/* SECTION 5: CAPABILITY PILLARS & MARQUEE */}
      <section className="pf-why" id="portfolio-pillars">
        <div className="pf-shell">
          <div className="pf-rule" aria-hidden="true" />

          <div className="pf-why-grid">
            <div className="pf-why-lead">
              <PortfolioLabel>What defines our work</PortfolioLabel>
              <h2 className="pf-section-title">
                Built on clarity,
                <br />
                craft, and trust.
              </h2>
              <p className="pf-why-sub">
                We focus on what actually helps teams ship better digital
                products—creative thinking, dependable engineering, and honest
                collaboration.
              </p>

              <div className="pf-why-commitment">
                <span>
                  <span className="pf-dot" aria-hidden="true" />
                  Our commitment
                </span>
                <p>
                  No unnecessary complexity. No technology for technology&rsquo;s
                  sake. Just focused execution and work that makes a measurable
                  difference.
                </p>
              </div>
            </div>

            <div className="pf-why-cards">
              {portfolioPillars.map((item, index) => (
                <motion.article
                  key={item.number}
                  className="pf-why-card"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <span className="pf-why-num">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>

          <div
            className="pf-marquee-wrap"
            aria-label="Capabilities and industries"
          >
            <div className="pf-marquee-track">
              {[0, 1].map((dupIndex) => (
                <div
                  className="pf-marquee-group"
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                >
                  {portfolioDomains.map((domain) => (
                    <span
                      className="pf-marquee-item"
                      key={`${dupIndex}-${domain}`}
                    >
                      {domain}
                      <i className="pf-marquee-dot" aria-hidden="true" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CLOSING CTA */}
      <PortfolioCTA />

      {/* SECTION 7: STUDIO SLIDER */}
      <StudioSlider />
    </div>
  );
};

export default Portfolio;
