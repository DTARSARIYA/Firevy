import React, { useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Minus,
  Plus,
} from "lucide-react";
import { motion } from "framer-motion";
import StudioSlider from "../components/services/StudioSlider";
import BlogPage from "./BlogPage";
import { blogPostMap } from "../data/blogData";
import "../styles/ServicesPage.css";
import "../styles/ResourcesPage.css";

const resourceItems = [
  {
    slug: "insights",
    n: "01",
    title: "Insights",
    subtitle: "Ideas that move technology forward.",
    desc: "Practical perspectives on product engineering, digital strategy, and scaling reliable platforms.",
    tags: ["Architecture", "Product thinking", "Delivery"],
    details:
      "We share lessons learned from helping teams simplify legacy workflows, prioritize high-impact product milestones, and ship dependable software.",
    intro:
      "Technology is constantly evolving. Making the right decisions requires more than following trends. It requires a clear understanding of business goals, users and long-term impact.",
    sections: [
      {
        title: "Building better digital products",
        text: "Successful digital products begin with a clear problem. Before choosing a framework or writing code, teams need to understand user expectations, business requirements and the outcomes they want to achieve.",
        points: [
          "Understand the actual problem before selecting technology.",
          "Prioritize features according to user and business value.",
          "Build flexible systems that can evolve with changing needs.",
        ],
      },
      {
        title: "Engineering with scalability in mind",
        text: "A scalable application is designed to handle growth without becoming difficult to maintain. Good architecture, reusable components and clear development practices help create dependable platforms.",
        points: [
          "Use modular and maintainable architecture.",
          "Plan for performance and growing user demand.",
          "Maintain consistent development standards.",
        ],
      },
      {
        title: "Turning strategy into execution",
        text: "A strong technology strategy connects business objectives with practical development milestones. Small, measurable improvements help teams deliver value while reducing unnecessary complexity.",
        points: [
          "Define measurable product milestones.",
          "Review performance and improve continuously.",
          "Keep technical decisions aligned with business goals.",
        ],
      },
    ],
  },
  {
    slug: "blog",
    n: "02",
    title: "Blog",
    subtitle: "Stories, ideas and practical development knowledge.",
    desc: "Notes from our engineering and design teams on building clearer, faster user experiences.",
    tags: ["Frontend", "UX systems", "AI workflows"],
    details:
      "Read articles on clean React architectures, pragmatic design systems, and thoughtful automation patterns for everyday business tools.",
    intro:
      "Explore practical articles and perspectives from the world of software development, design and digital innovation. Our blog focuses on ideas that teams can apply to real projects.",
    sections: [
      {
        title: "Modern frontend development",
        text: "Modern frontend development is about building experiences that are fast, accessible and easy to maintain. React, component-driven architecture and thoughtful state management help teams create consistent applications.",
        points: [
          "Create reusable React components.",
          "Improve page performance and loading experience.",
          "Build responsive layouts for different devices.",
        ],
      },
      {
        title: "Designing meaningful user experiences",
        text: "A good user experience makes complex tasks feel simple. Clear navigation, readable content, accessible interactions and consistent design patterns help users accomplish their goals.",
        points: [
          "Keep navigation clear and predictable.",
          "Use consistent spacing, typography and components.",
          "Design for accessibility and mobile usability.",
        ],
      },
      {
        title: "Practical AI and automation",
        text: "AI and automation can reduce repetitive work and help teams make better use of information. The best solutions focus on practical problems and fit naturally into existing workflows.",
        points: [
          "Identify repetitive tasks worth automating.",
          "Evaluate accuracy and reliability.",
          "Keep human review where decisions require it.",
        ],
      },
    ],
  },
  {
    slug: "technology-guides",
    n: "03",
    title: "Technology Guides",
    subtitle: "Make confident technology decisions.",
    desc: "Clear playbooks to help teams choose the right stack, cloud setup, and automation approach.",
    tags: ["Cloud & DevOps", "Security", "Modernization"],
    details:
      "Compare architectural trade-offs, security checklists, and deployment workflows before committing engineering resources.",
    intro:
      "Choosing the right technology can make a significant difference to a project's performance, security and future growth. These guides explain important concepts in a practical and accessible way.",
    sections: [
      {
        title: "Choosing the right technology stack",
        text: "A technology stack should support the project's requirements, team capabilities and long-term roadmap. The newest technology is not always the best choice.",
        points: [
          "Evaluate project complexity and requirements.",
          "Consider developer experience and maintainability.",
          "Review ecosystem maturity and community support.",
        ],
      },
      {
        title: "Cloud infrastructure and DevOps",
        text: "Cloud infrastructure and DevOps practices help teams deploy applications reliably and manage changing workloads. Automation and monitoring are important parts of a dependable delivery process.",
        points: [
          "Choose infrastructure according to workload needs.",
          "Automate repeatable build and deployment tasks.",
          "Monitor application health and performance.",
        ],
      },
      {
        title: "Security and modernization",
        text: "Security should be considered throughout the development lifecycle. Modernization also requires careful planning to improve existing systems without disrupting essential business operations.",
        points: [
          "Apply secure authentication and access controls.",
          "Keep dependencies and infrastructure updated.",
          "Plan migrations in manageable stages.",
        ],
      },
    ],
  },
  {
    slug: "faqs",
    n: "04",
    title: "FAQs",
    subtitle: "Clear answers. Better collaboration.",
    desc: "Answers on timelines, collaboration models, project scoping, and ongoing product support.",
    tags: ["Engagement", "Timelines", "Support"],
    details:
      "Whether you are scoping an MVP or modernizing an existing platform, we work transparently in focused iterations with clear ownership.",
    intro:
      "Have questions about working with a software development team? Find answers to common questions about project planning, development, communication and ongoing support.",
    sections: [
      {
        title: "Project planning and timelines",
        text: "Project timelines depend on scope, complexity, integrations and the required features. We begin by understanding the requirements and breaking the work into clear milestones.",
        points: [
          "Discuss the project goals and requirements.",
          "Define scope, priorities and milestones.",
          "Review progress throughout development.",
        ],
      },
      {
        title: "Working and collaboration",
        text: "A successful engagement depends on clear communication and shared expectations. Teams collaborate through regular updates, feedback sessions and milestone reviews.",
        points: [
          "Maintain clear communication channels.",
          "Review work at agreed milestones.",
          "Keep project priorities transparent.",
        ],
      },
      {
        title: "Maintenance and ongoing support",
        text: "Launching a product is only one part of its lifecycle. Regular maintenance, performance monitoring and planned improvements help keep applications reliable over time.",
        points: [
          "Monitor application performance.",
          "Address bugs and technical issues.",
          "Plan improvements as requirements evolve.",
        ],
      },
    ],
  },
];

const heroPrinciples = [
  { number: "01", label: "Practical knowledge" },
  { number: "02", label: "Better decisions" },
  { number: "03", label: "Future-ready thinking" },
];

const libraryMeta = [
  {
    label: "Collections",
    value: "Insights, Blog, Technology Guides & FAQs",
  },
  {
    label: "Audience",
    value: "Founders, Product Leaders & Engineering Teams",
  },
  {
    label: "Focus",
    value: "Product Strategy, UX Systems, Cloud & Applied AI",
  },
];

const libraryMetrics = [
  { value: "04", label: "Focused resource collections" },
  { value: "12+", label: "Core engineering & UX playbooks" },
  { value: "06", label: "Key project & delivery answers" },
];

const resourcePillars = [
  {
    number: "01",
    title: "Practical knowledge",
    desc: "Ideas and guidance focused on real development challenges rather than fleeting trends.",
  },
  {
    number: "02",
    title: "Better decisions",
    desc: "Understand architectural trade-offs and scope options before committing engineering effort.",
  },
  {
    number: "03",
    title: "Future-ready thinking",
    desc: "Build digital platforms with maintainability, security, and scalability from day one.",
  },
  {
    number: "04",
    title: "Clear collaboration",
    desc: "Shared vocabulary and transparent milestones that keep design, engineering, and stakeholders aligned.",
  },
];

const resourceTopics = [
  "Product Architecture",
  "Frontend Systems",
  "Cloud & DevOps",
  "Applied AI",
  "Security Reviews",
  "UX Craft",
  "MVP Scoping",
  "Ongoing Support",
];

const faqQuestions = [
  {
    question: "How does a software project get started?",
    answer:
      "A project begins with understanding your goals, users, requirements and expected outcomes. From there, the scope and priorities can be organised into clear development milestones.",
  },
  {
    question: "How long does a software development project take?",
    answer:
      "Timelines depend on the project's scope, complexity, integrations and required features. Defining requirements and milestones early helps establish a more realistic plan.",
  },
  {
    question: "How does the collaboration process work?",
    answer:
      "Successful collaboration relies on clear communication, shared expectations, regular updates, feedback sessions and milestone reviews.",
  },
  {
    question: "Can you help modernize an existing application?",
    answer:
      "Modernization can involve reviewing the current architecture, identifying areas for improvement and planning changes in manageable stages to reduce disruption.",
  },
  {
    question: "What happens after a product is launched?",
    answer:
      "A product's lifecycle continues after launch. Maintenance, performance monitoring, issue resolution and planned improvements help keep an application reliable as requirements evolve.",
  },
  {
    question: "How should we choose the right technology stack?",
    answer:
      "Start with the project's requirements, complexity, team capabilities and long-term roadmap. Maintainability, ecosystem maturity and developer experience matter alongside technical features.",
  },
];

function ResourceLabel({ children }) {
  return (
    <div className="rs-label">
      <span className="rs-dot" aria-hidden="true" />
      {children}
    </div>
  );
}

function ResourceClosingCTA() {
  return (
    <section className="rs-closing" id="resources-cta">
      <div className="rs-shell">
        <ResourceLabel>Have a project in mind?</ResourceLabel>

        <h2 className="rs-closing-title">
          Let&rsquo;s build
          <br />
          what&rsquo;s next
        </h2>

        <div className="rs-closing-actions">
          <Link className="rs-pill-btn" to="/contact">
            Talk to our team
            <span className="rs-pill-icon" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>

          <Link className="rs-text-link" to="/portfolio">
            Explore our work
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ResourceSubHeader({ activeSlug, eyebrow, title, subtitle }) {
  return (
    <section className="rs-sub-hero">
      <div className="rs-shell">
        <div className="rs-sub-topbar">
          <Link className="rs-sub-back" to="/resources">
            <ArrowLeft size={16} /> Back to Resources
          </Link>

          <nav className="rs-sub-nav" aria-label="Resource collections">
            {resourceItems.map((item) => (
              <Link
                key={item.slug}
                to={`/resources/${item.slug}`}
                className={`rs-sub-tab ${
                  activeSlug === item.slug ? "is-active" : ""
                }`}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <ResourceLabel>{eyebrow}</ResourceLabel>
        <h1 className="rs-sub-title">{title}</h1>
        {subtitle && <p className="rs-sub-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}

function InsightsView({ item }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <section className="rs-sub-band">
        <div className="rs-shell">
          <div className="rs-story-grid">
            <aside className="rs-story-aside">
              <ResourceLabel>Field notes / {item.n}</ResourceLabel>
              <h2 className="rs-story-heading">
                Better questions lead to better products.
              </h2>
              <dl className="rs-meta-list">
                <div className="rs-meta-row">
                  <dt>Collection</dt>
                  <dd>{item.title}</dd>
                </div>
                <div className="rs-meta-row">
                  <dt>Topics</dt>
                  <dd>{item.tags.join(" · ")}</dd>
                </div>
                <div className="rs-meta-row">
                  <dt>Perspective</dt>
                  <dd>Strategy, Architecture &amp; Delivery</dd>
                </div>
              </dl>
            </aside>

            <motion.div
              className="rs-story-main"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="rs-story-lead">{item.intro}</p>
              <blockquote className="rs-leader-quote">
                &ldquo;{item.details}&rdquo;
              </blockquote>
              <p className="rs-story-copy">{item.desc}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="rs-approach">
        <div className="rs-shell">
          <div className="rs-rule" aria-hidden="true" />
          <ResourceLabel>Thoughts to explore</ResourceLabel>

          <div className="rs-approach-body" style={{ marginTop: 12 }}>
            <div className="rs-approach-intro">
              <h2 className="rs-approach-desc">
                Ideas worth thinking about before you build.
              </h2>
              <p className="rs-approach-sub">
                Explore each core insight below to see how product clarity,
                scalable engineering, and disciplined execution fit together.
              </p>
              <Link className="rs-pill-btn" to="/contact">
                Discuss your roadmap
                <span className="rs-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="rs-approach-list" role="list">
              {item.sections.map((section, index) => {
                const isOpen = activeIndex === index;
                return (
                  <motion.div
                    key={section.title}
                    role="listitem"
                    className={`rs-approach-row ${isOpen ? "is-active" : ""}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                  >
                    <button
                      type="button"
                      className="rs-approach-trigger"
                      onClick={() => setActiveIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="rs-approach-num">0{index + 1}</span>
                      <div className="rs-approach-heading">
                        <h3>{section.title}</h3>
                        <p>{section.text}</p>
                      </div>
                      <span className="rs-approach-toggle" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <div className="rs-approach-panel">
                      <div className="rs-approach-panel-inner">
                        <ul className="rs-brochure-points rs-panel-points">
                          {section.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BlogView({ item }) {
  return (
    <>
      <section className="rs-sub-band">
        <div className="rs-shell">
          <div className="rs-showcase-frame" style={{ marginTop: 0 }}>
            <img
              src="/images/our_culture.JPG"
              alt="Firevy engineering and design notes"
              className="rs-showcase-img"
            />
            <div className="rs-showcase-grid" aria-hidden="true" />
            <div className="rs-showcase-glow" aria-hidden="true" />

            <div className="rs-showcase-top">
              <span className="rs-showcase-tag">
                <i aria-hidden="true" />
                THE FIREVY BLOG / {item.n}
              </span>
              <div className="rs-showcase-pills">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="rs-showcase-bottom">
              <h2 className="rs-showcase-statement">
                Make space for better ideas.
              </h2>
              <div className="rs-showcase-stamp" aria-hidden="true">
                <span>Collection</span>
                <b>
                  Notes
                  <br />
                  / {item.n}
                </b>
              </div>
            </div>
          </div>

          <div className="rs-story-note-box" style={{ marginTop: 32 }}>
            <span className="rs-placeholder-pill">Editorial focus</span>
            <p>{item.intro}</p>
            <p>{item.details}</p>
          </div>
        </div>
      </section>

      <section className="rs-sub-band">
        <div className="rs-shell">
          <div className="rs-rule" aria-hidden="true" />
          <ResourceLabel>Explore the topics</ResourceLabel>
          <h2 className="rs-section-title">
            Ideas from across the digital world.
          </h2>

          <div className="rs-brochure-grid">
            {item.sections.map((section, index) => (
              <article className="rs-brochure-card" key={section.title}>
                <div className="rs-brochure-top">
                  <span className="rs-why-num" style={{ marginBottom: 0 }}>
                    0{index + 1}
                  </span>
                  <span className="rs-brochure-tag">
                    {item.tags[index] || `Topic 0${index + 1}`}
                  </span>
                </div>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
                <ul className="rs-brochure-points">
                  {section.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function GuidesView({ item }) {
  return (
    <>
      <section className="rs-sub-band">
        <div className="rs-shell">
          <div className="rs-story-grid">
            <aside className="rs-story-aside">
              <ResourceLabel>Practical library / {item.n}</ResourceLabel>
              <h2 className="rs-story-heading">
                Understand the choices. Choose with confidence.
              </h2>
              <dl className="rs-meta-list">
                <div className="rs-meta-row">
                  <dt>Format</dt>
                  <dd>Actionable Playbooks &amp; Checklists</dd>
                </div>
                <div className="rs-meta-row">
                  <dt>Focus Areas</dt>
                  <dd>{item.tags.join(" · ")}</dd>
                </div>
                <div className="rs-meta-row">
                  <dt>Guides</dt>
                  <dd>03 Essential Decision Frameworks</dd>
                </div>
              </dl>
            </aside>

            <div className="rs-story-main">
              <p className="rs-story-lead">{item.intro}</p>
              <blockquote className="rs-leader-quote">
                Before you build: {item.details}
              </blockquote>
              <p className="rs-story-copy">{item.desc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rs-sub-band">
        <div className="rs-shell">
          <div className="rs-rule" aria-hidden="true" />
          <ResourceLabel>Guide collection</ResourceLabel>
          <h2 className="rs-section-title">
            A clearer path through technology.
          </h2>

          <div className="rs-brochure-grid">
            {item.sections.map((section, index) => (
              <article className="rs-brochure-card" key={section.title}>
                <div className="rs-brochure-top">
                  <span className="rs-why-num" style={{ marginBottom: 0 }}>
                    0{index + 1}
                  </span>
                  <span className="rs-brochure-tag">
                    {item.tags[index] || `Guide 0${index + 1}`}
                  </span>
                </div>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
                <ul className="rs-brochure-points">
                  {section.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FAQsView({ item }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="rs-sub-band">
        <div className="rs-shell">
          <div className="rs-story-note-box">
            <span className="rs-placeholder-pill">Good to know</span>
            <p>{item.intro}</p>
            <p>{item.details}</p>
          </div>
        </div>
      </section>

      <section className="rs-approach">
        <div className="rs-shell">
          <div className="rs-rule" aria-hidden="true" />
          <ResourceLabel>Frequently asked</ResourceLabel>

          <div className="rs-approach-body" style={{ marginTop: 12 }}>
            <div className="rs-approach-intro">
              <h2 className="rs-approach-desc">
                Answers to help you move forward.
              </h2>
              <p className="rs-approach-sub">
                Can&rsquo;t find what you&rsquo;re looking for? Start a direct
                conversation with our engineering and product team.
              </p>
              <Link className="rs-pill-btn" to="/contact">
                Ask our team
                <span className="rs-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="rs-approach-list" role="list">
              {faqQuestions.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <motion.div
                    key={faq.question}
                    role="listitem"
                    className={`rs-approach-row ${isOpen ? "is-active" : ""}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                  >
                    <button
                      type="button"
                      className="rs-approach-trigger"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="rs-approach-num">0{index + 1}</span>
                      <div className="rs-approach-heading">
                        <h3>{faq.question}</h3>
                      </div>
                      <span className="rs-approach-toggle" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <div className="rs-approach-panel">
                      <div className="rs-approach-panel-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ResourceRelated({ currentSlug }) {
  const related = resourceItems.filter((item) => item.slug !== currentSlug);

  return (
    <section className="rs-sub-band">
      <div className="rs-shell">
        <div className="rs-rule" aria-hidden="true" />
        <ResourceLabel>Keep exploring</ResourceLabel>
        <h2 className="rs-section-title">More from the library.</h2>

        <div className="rs-brochure-grid">
          {related.map((item) => (
            <Link
              to={`/resources/${item.slug}`}
              className="rs-brochure-card"
              key={item.slug}
            >
              <div className="rs-brochure-top">
                <span className="rs-why-num" style={{ marginBottom: 0 }}>
                  {item.n}
                </span>
                <span className="rs-brochure-tag">{item.tags[0]}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div className="rs-closing-actions" style={{ marginTop: "auto" }}>
                <span className="rs-text-link">
                  Open {item.title} <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResourceDetailPage({ item }) {
  return (
    <div className={`resources-page rs-${item.slug}`}>
      <ResourceSubHeader
        activeSlug={item.slug}
        eyebrow={`Resource collection / ${item.n}`}
        title={item.title}
        subtitle={item.subtitle}
      />

      {item.slug === "insights" && <InsightsView item={item} />}
      {item.slug === "blog" && <BlogView item={item} />}
      {item.slug === "technology-guides" && <GuidesView item={item} />}
      {item.slug === "faqs" && <FAQsView item={item} />}

      <ResourceRelated currentSlug={item.slug} />
      <ResourceClosingCTA />
      <StudioSlider />
    </div>
  );
}

function ResourcesOverview() {
  const [activeFaq, setActiveFaq] = useState(0);
  const currentFaq = faqQuestions[activeFaq];
  const totalFaqs = faqQuestions.length;

  const prevFaq = () => setActiveFaq((i) => (i - 1 + totalFaqs) % totalFaqs);
  const nextFaq = () => setActiveFaq((i) => (i + 1) % totalFaqs);

  return (
    <div className="resources-page" id="resources">
      {/* SECTION 1: HERO & LIBRARY SHOWCASE */}
      <section className="rs-hero" id="resources-top">
        <div className="rs-shell">
          <ResourceLabel>Resource Library</ResourceLabel>

          <motion.h1
            className="rs-hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>
              Clarity for teams
              <br />
            </span>
            <span>
              shaping digital
              <br />
            </span>
            <span>products &amp; craft</span>
          </motion.h1>

          <div className="rs-hero-split">
            <div className="rs-hero-principles" aria-label="Library principles">
              {heroPrinciples.map((item) => (
                <div className="rs-principle-item" key={item.number}>
                  <span className="rs-principle-num">{item.number}</span>
                  <span aria-hidden="true">/</span>
                  <span className="rs-principle-label">{item.label}</span>
                </div>
              ))}
            </div>

            <motion.div
              className="rs-hero-lead-col"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="rs-hero-lead">
                Explore ideas, practical guides, and perspectives that help your
                team make confident technology and product decisions.
              </p>
              <p className="rs-hero-body">
                Built from over two decades of shipping web, mobile, cloud, and
                AI solutions—this library distills what works into clear,
                reusable frameworks.
              </p>
              <a className="rs-pill-btn" href="#rs-collections">
                Explore the library
                <span className="rs-pill-icon" aria-hidden="true">
                  <ArrowDownRight size={15} />
                </span>
              </a>
            </motion.div>
          </div>

          <motion.div
            className="rs-showcase-frame"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src="/images/our_culture.JPG"
              alt="Firevy studio knowledge sharing and collaboration"
              className="rs-showcase-img"
            />
            <div className="rs-showcase-grid" aria-hidden="true" />
            <div className="rs-showcase-glow" aria-hidden="true" />

            <div className="rs-showcase-top">
              <span className="rs-showcase-tag">
                <i aria-hidden="true" />
                FIREVY.CO / RESOURCE LIBRARY
              </span>
              <div className="rs-showcase-pills">
                {resourceItems.map((item) => (
                  <Link key={item.slug} to={`/resources/${item.slug}`}>
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rs-showcase-bottom">
              <h2 className="rs-showcase-statement">
                Good decisions start with good questions.
              </h2>
              <div className="rs-showcase-stamp" aria-hidden="true">
                <span>01 — 04</span>
                <b>
                  Firevy
                  <br />
                  Library
                </b>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: STICKY OVERVIEW & METRICS */}
      <section className="rs-story" id="library-overview">
        <div className="rs-shell">
          <div className="rs-rule" aria-hidden="true" />

          <div className="rs-story-grid">
            <aside className="rs-story-aside">
              <ResourceLabel>Inside the library</ResourceLabel>

              <h2 className="rs-story-heading">
                A practical guide
                <br />
                to building well.
              </h2>

              <dl className="rs-meta-list">
                {libraryMeta.map((note) => (
                  <div className="rs-meta-row" key={note.label}>
                    <dt>{note.label}</dt>
                    <dd>{note.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <motion.div
              className="rs-story-main"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="rs-story-lead">
                Different questions need different perspectives. Our library
                organizes real-world engineering, UX, and product strategy
                lessons into four focused collections.
              </p>
              <p className="rs-story-copy">
                Whether you are scoping a new platform, comparing technology
                stacks, or planning a legacy modernization, these resources help
                teams align early and avoid unnecessary complexity.
              </p>

              <div className="rs-story-note-box">
                <span className="rs-placeholder-pill">Our perspective</span>
                <p>
                  Everything here reflects how our designers, architects, and
                  engineers work directly with clients—transparently, without
                  jargon, and focused on measurable outcomes.
                </p>
              </div>

              <div className="rs-vision-card">
                <h3>A better way to move forward</h3>
                <p>
                  Start with the collection that matches where you are today:
                  explore strategic Insights, practical Blog notes, structured
                  Technology Guides, or clear collaboration FAQs.
                </p>
              </div>

              <div className="rs-metrics-row" aria-label="Library highlights">
                {libraryMetrics.map((metric) => (
                  <div className="rs-metric-item" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: COLLECTIONS INDEX (OVERSIZED HEADER + NUMBERED ROWS) */}
      <section className="rs-approach" id="rs-collections">
        <div className="rs-shell">
          <div className="rs-rule" aria-hidden="true" />

          <ResourceLabel>The Knowledge Library</ResourceLabel>
          <h2 className="rs-giant-word">Library</h2>

          <div className="rs-approach-body">
            <div className="rs-approach-intro">
              <h3 className="rs-approach-desc">
                Explore what you need to know before your next step.
              </h3>
              <p className="rs-approach-sub">
                Four dedicated collections covering strategy, frontend &amp; UX
                practice, cloud &amp; security playbooks, and engagement FAQs.
              </p>
              <Link className="rs-pill-btn" to="/contact">
                Discuss your project
                <span className="rs-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="rs-approach-list" role="list">
              {resourceItems.map((item, index) => (
                <motion.div
                  key={item.slug}
                  role="listitem"
                  className="rs-approach-row"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                >
                  <Link
                    to={`/resources/${item.slug}`}
                    className="rs-approach-trigger"
                  >
                    <span className="rs-approach-num">{item.n}</span>
                    <div className="rs-approach-heading">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      <div className="rs-row-chips">
                        {item.tags.map((tag) => (
                          <span className="rs-focus-chip" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="rs-approach-toggle" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: EDITORIAL PILLARS + TOPIC MARQUEE */}
      <section className="rs-why" id="resource-pillars">
        <div className="rs-shell">
          <div className="rs-rule" aria-hidden="true" />

          <div className="rs-why-grid">
            <div className="rs-why-lead">
              <ResourceLabel>What guides our writing</ResourceLabel>
              <h2 className="rs-section-title">
                Built on clarity,
                <br />
                craft, and trust.
              </h2>
              <p className="rs-why-sub">
                We focus on what actually helps teams ship better digital
                products—clear thinking, dependable engineering, and honest
                guidance.
              </p>

              <div className="rs-why-commitment">
                <span>
                  <span className="rs-dot" aria-hidden="true" />
                  Editorial standard
                </span>
                <p>
                  No buzzwords. No technology for technology&rsquo;s sake. Just
                  practical ideas grounded in real product delivery.
                </p>
              </div>
            </div>

            <div className="rs-why-cards">
              {resourcePillars.map((item, index) => (
                <motion.article
                  key={item.number}
                  className="rs-why-card"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <span className="rs-why-num">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="rs-marquee-wrap" aria-label="Core resource topics">
            <div className="rs-marquee-track">
              {[0, 1].map((dupIndex) => (
                <div
                  className="rs-marquee-group"
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                >
                  {resourceTopics.map((topic) => (
                    <span
                      className="rs-marquee-item"
                      key={`${dupIndex}-${topic}`}
                    >
                      {topic}
                      <i className="rs-marquee-dot" aria-hidden="true" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: QUICK ANSWERS READER (TESTIMONIALS STYLE) */}
      <section className="rs-testimonials" id="quick-answers">
        <div className="rs-shell">
          <div className="rs-testimonials-grid">
            <div className="rs-testimonials-intro">
              <ResourceLabel>Quick Answers</ResourceLabel>

              <h2>Questions teams ask before starting.</h2>
              <p>
                Clear answers on project scoping, timelines, collaboration, and
                post-launch support.
              </p>

              <div
                className="rs-testimonials-controls"
                aria-label="FAQ navigation"
              >
                <button
                  type="button"
                  className="rs-round-btn"
                  onClick={prevFaq}
                  aria-label="Previous question"
                >
                  <ArrowLeft size={16} />
                </button>
                <span className="rs-testimonial-counter">
                  {String(activeFaq + 1).padStart(2, "0")} /{" "}
                  {String(totalFaqs).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="rs-round-btn"
                  onClick={nextFaq}
                  aria-label="Next question"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <motion.div
              key={currentFaq.question}
              className="rs-testimonial-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="rs-testimonial-top">
                <span className="rs-quote-badge" aria-hidden="true">
                  <HelpCircle size={17} />
                </span>
                <span className="rs-testimonial-tag">
                  FAQ {String(activeFaq + 1).padStart(2, "0")}
                </span>
              </div>

              <blockquote className="rs-testimonial-quote">
                {currentFaq.question}
              </blockquote>

              <div className="rs-testimonial-author">
                <p>{currentFaq.answer}</p>
                <Link className="rs-text-link" to="/resources/faqs">
                  View all FAQs <ArrowUpRight size={15} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CLOSING CTA */}
      <ResourceClosingCTA />

      {/* SECTION 7: STUDIO SLIDER */}
      <StudioSlider />
    </div>
  );
}

export default function ResourcesPage() {
  const { slug } = useParams();

  if (!slug || slug === "blog" || blogPostMap[slug]) {
    return <BlogPage basePath="/resources" />;
  }

  const activeItem = resourceItems.find((item) => item.slug === slug);

  if (!activeItem) {
    return (
      <div className="resources-page">
        <section className="rs-sub-hero">
          <div className="rs-shell">
            <ResourceLabel>404 / Resource not found</ResourceLabel>
            <h1 className="rs-sub-title">This page doesn&rsquo;t exist.</h1>
            <p className="rs-sub-subtitle">
              The article or resource collection you&rsquo;re looking for could
              not be found. Explore all articles from our studio blog.
            </p>
            <div className="rs-closing-actions" style={{ marginTop: 36 }}>
              <Link to="/resources" className="rs-pill-btn">
                Back to blog
                <span className="rs-pill-icon" aria-hidden="true">
                  <ArrowLeft size={15} />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return <ResourceDetailPage item={activeItem} />;
}
