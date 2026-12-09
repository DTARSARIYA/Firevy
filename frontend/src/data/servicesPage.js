/**
 * Structured content for the MadeByShape-inspired Firevy Services page (/services)
 * and every dedicated service sub-page (/services/:slug).
 */

export const servicesPageHero = {
  label: "Services",
  titleLines: ["We’re a digital", "product studio", "with range"],
  lead: "We bring thoughtful design and dependable engineering to ambitious teams—and deliver software, platforms, and brand experiences you can stand behind.",
  ctaLabel: "Start a project",
  ctaTo: "/contact",
  bannerImage: "/images/team.jpeg",
  bannerEyebrow: "FIREVY.CO STUDIO CAPABILITIES",
  bannerStatement: "Strategy, Design & Engineering under one roof.",
  bannerStats: [
    { value: "23+", label: "Years of engineering experience" },
    { value: "1500+", label: "Digital products & systems delivered" },
    { value: "ISO 27001", label: "Security & quality certified" },
  ],
};

export const expertiseGroups = [
  {
    id: "design",
    name: "Design",
    desc: "In-house product and brand designers shaping intuitive interfaces and visual identities built for real users.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
    imageCaption: "Research-led UX, Design Systems & Visual Craft",
    items: [
      {
        slug: "product-ux-design",
        title: "Product & UX Design",
        subtitle: "User research, information architecture & interactive prototypes",
        desc: "Research-led product design that turns complex workflows into clear interfaces people can move through effortlessly.",
        heroImage:
          "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
        secondaryImage:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
        timeline: "3–6 Weeks",
        engagement: "Discovery & Design Sprint",
        tags: ["Discovery", "Wireframes", "Prototyping", "User Testing"],
        tools: ["Figma", "FigJam", "Maze", "Lottie", "Storybook"],
        highlights: [
          "User research, stakeholder workshops, and journey mapping around real constraints",
          "Interactive clickable prototypes validated before engineering begins",
          "Developer-ready specs, edge states, and interaction notes documented clearly",
        ],
        deliverables: [
          {
            title: "UX Audit & User Flows",
            desc: "Heuristic review, task flows, and simplified navigation structures that remove friction.",
          },
          {
            title: "Low-to-High Fidelity Wireframes",
            desc: "Structured layouts covering desktop, tablet, and mobile breakpoints from day one.",
          },
          {
            title: "Interactive Figma Prototypes",
            desc: "Testable user journeys stakeholders and end-users can click through before coding.",
          },
          {
            title: "Usability Validation",
            desc: "Structured feedback loops to refine clarity, hierarchy, and conversion paths.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Empathize & Discover",
            desc: "We interview stakeholders, audit existing flows, and map the core user jobs-to-be-done.",
          },
          {
            step: "02",
            title: "Structure & Wireframe",
            desc: "We organize information hierarchy and sketch low-friction screen flows.",
          },
          {
            step: "03",
            title: "Craft & Prototype",
            desc: "We build interactive prototypes with real copy, micro-states, and responsive layouts.",
          },
          {
            step: "04",
            title: "Validate & Handoff",
            desc: "We test with real users and hand off clean, annotated components to engineering.",
          },
        ],
        faqs: [
          {
            q: "Can you redesign an existing product without halting development?",
            a: "Yes. We often run phased UX audits and modular screen upgrades alongside your live engineering roadmap.",
          },
          {
            q: "Do you work directly with our internal developers?",
            a: "Always. Our designers collaborate directly in Figma, Slack, and sprint reviews with your engineering team.",
          },
        ],
      },
      {
        slug: "ui-design-systems",
        title: "UI & Design Systems",
        subtitle: "Tokenized component libraries, accessibility & multi-product consistency",
        desc: "Scalable interface design and reusable component systems that keep your product consistent as your team grows.",
        heroImage:
          "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
        secondaryImage:
          "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
        timeline: "4–8 Weeks",
        engagement: "Component Architecture",
        tags: ["Interface design", "Component libraries", "Design tokens", "WCAG AA"],
        tools: ["Figma Variables", "Storybook", "React", "Radix UI", "CSS Tokens"],
        highlights: [
          "Token-based color, typography, spacing, and elevation foundations",
          "Reusable Figma and React component libraries with clear usage guidelines",
          "WCAG accessibility baked into contrast ratios, focus states, and keyboard flows",
        ],
        deliverables: [
          {
            title: "Design Token Architecture",
            desc: "Semantic color, type, and spacing tokens supporting light and dark themes cleanly.",
          },
          {
            title: "Figma UI Kit",
            desc: "Auto-layout components with all interactive variants, sizes, and states.",
          },
          {
            title: "Coded Component Sync",
            desc: "Production-ready React/CSS components aligned 1:1 with Figma tokens.",
          },
          {
            title: "Governance Playbook",
            desc: "Clear documentation so designers and engineers adopt and extend the system effortlessly.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Interface Inventory",
            desc: "We audit existing screens to spot inconsistencies and consolidate duplicate patterns.",
          },
          {
            step: "02",
            title: "Token Foundations",
            desc: "We establish typography scales, semantic palettes, radii, and grid rules.",
          },
          {
            step: "03",
            title: "Component Library",
            desc: "We design and build core primitives—buttons, inputs, tables, modals, and cards.",
          },
          {
            step: "04",
            title: "Rollout & Training",
            desc: "We document patterns in Storybook/Figma and onboard your product squads.",
          },
        ],
        faqs: [
          {
            q: "Is a design system worth it for a mid-sized product?",
            a: "Yes—a lean, well-structured token and component kit cuts UI build time dramatically and prevents visual drift.",
          },
          {
            q: "Can you build the React component code too?",
            a: "Yes, our UI engineers ship accessible React and CSS libraries alongside the Figma system.",
          },
        ],
      },
      {
        slug: "brand-identity",
        title: "Brand Identity",
        subtitle: "Visual identities, typography, color & digital brand guidelines",
        desc: "Visual identities engineered for digital products first, with the type, color, and voice to hold up everywhere else.",
        heroImage:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
        secondaryImage:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        timeline: "4–6 Weeks",
        engagement: "Brand & Identity Sprint",
        tags: ["Identity", "Type & colour", "Art direction", "Guidelines"],
        tools: ["Illustrator", "Figma", "Brand Books", "Motion Guidelines"],
        highlights: [
          "Distinctive logo marks and wordmarks tested at favicon, mobile, and billboard scale",
          "Typography and color systems calibrated for crisp screen legibility",
          "Practical brand guidelines your own team can apply across web, decks, and social",
        ],
        deliverables: [
          {
            title: "Brand Positioning & Direction",
            desc: "Visual moodboards and strategic territory defining how your brand looks and sounds.",
          },
          {
            title: "Logo & Mark System",
            desc: "Primary wordmark, icon mark, monochrome lockups, and responsive sizing rules.",
          },
          {
            title: "Digital Typography & Palette",
            desc: "Screen-tested font pairings and accessible brand/surface color palettes.",
          },
          {
            title: "Brand Guidelines Deck",
            desc: "A clean digital handbook with templates for social, pitch decks, and product UI.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Brand Discovery",
            desc: "We explore your audience, positioning, competitors, and personality attributes.",
          },
          {
            step: "02",
            title: "Creative Territories",
            desc: "We present focused visual directions before refining a single confident concept.",
          },
          {
            step: "03",
            title: "System Expansion",
            desc: "We build out typography, iconography, graphic motifs, and photography direction.",
          },
          {
            step: "04",
            title: "Asset & Guide Delivery",
            desc: "You receive production vector files, web assets, and clear usage guidelines.",
          },
        ],
        faqs: [
          {
            q: "Can you refresh an existing brand without starting from zero?",
            a: "Yes—we frequently modernize legacy logos, color palettes, and typography for digital-first companies.",
          },
          {
            q: "Do we get full ownership of all source files?",
            a: "100%. Every SVG, vector, font license guidance, and Figma source file belongs to you.",
          },
        ],
      },
      {
        slug: "product-strategy",
        title: "Product Strategy",
        subtitle: "Roadmapping, MVP scoping & technical feasibility alignment",
        desc: "The structured thinking before the build: what to make, who it serves, and how you will measure success.",
        heroImage:
          "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
        secondaryImage:
          "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
        timeline: "2–4 Weeks",
        engagement: "Strategy & Roadmapping",
        tags: ["Roadmapping", "MVP scoping", "Validation", "Architecture"],
        tools: ["Product Blueprints", "User Story Mapping", "KPI Trees", "Tech Spikes"],
        highlights: [
          "Opportunity mapping grounded in real business constraints and user needs",
          "A tightly scoped first release with clear, measurable product outcomes",
          "Realistic engineering sequencing so effort lands where it delivers highest ROI",
        ],
        deliverables: [
          {
            title: "Discovery & Risk Matrix",
            desc: "Clear breakdown of user assumptions, technical integrations, and operational constraints.",
          },
          {
            title: "MVP Feature Prioritization",
            desc: "Pragmatic scope separating launch-critical features from phase-two enhancements.",
          },
          {
            title: "Architecture & Stack Plan",
            desc: "Recommended platforms, database models, and third-party services aligned to scale.",
          },
          {
            title: "Phased Delivery Roadmap",
            desc: "Milestone-by-milestone schedule and resourcing plan ready for execution.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Goal Alignment",
            desc: "We align leadership on business metrics, target segments, and timeline realities.",
          },
          {
            step: "02",
            title: "Workflow Mapping",
            desc: "We trace end-to-end customer and internal operator journeys to find bottlenecks.",
          },
          {
            step: "03",
            title: "Solution Shaping",
            desc: "We define the leanest architecture and feature set needed to prove value fast.",
          },
          {
            step: "04",
            title: "Actionable Blueprint",
            desc: "You leave with a clear scope, prototype direction, and build estimate.",
          },
        ],
        faqs: [
          {
            q: "Can we run a Strategy Sprint before committing to full engineering?",
            a: "Yes, many clients start with a 2–3 week discovery sprint to de-risk scope and budget before full build.",
          },
          {
            q: "What if we already have an internal tech team?",
            a: "Our product strategy blueprint hands off cleanly to your internal engineers or our joint squad.",
          },
        ],
      },
    ],
  },
  {
    id: "develop",
    name: "Develop",
    desc: "Full-stack engineering to a high standard—building dependable software, apps, cloud platforms, and applied AI.",
    image: "/images/services/team_card_saas.jpg",
    imageCaption: "Clean Architecture, Cloud Infrastructure & Applied AI",
    items: [
      {
        slug: "custom-software",
        title: "Custom Software",
        subtitle: "Enterprise portals, SaaS products & legacy system modernization",
        desc: "Purpose-built software that simplifies complex workflows, replaces manual spreadsheets, and helps your business move faster.",
        heroImage: "/images/services/team_card_saas.jpg",
        secondaryImage:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
        timeline: "8–16 Weeks",
        engagement: "Full-Cycle Engineering",
        tags: ["Web platforms", "Enterprise apps", "SaaS products", "APIs"],
        tools: ["React", "TypeScript", "Node.js", "Next.js", "PostgreSQL", "AWS"],
        highlights: [
          "Tailored software architecture aligned cleanly with your operational workflows",
          "Clean, modular, well-tested codebases designed for long-term maintainability",
          "Seamless integration with existing ERPs, CRMs, payment gateways, and APIs",
        ],
        deliverables: [
          {
            title: "Modular System Architecture",
            desc: "Scalable frontend, API, and database layers built for multi-role enterprise access.",
          },
          {
            title: "Custom Business Portals",
            desc: "Dashboards, billing workflows, reporting engines, and internal operations tools.",
          },
          {
            title: "Third-Party & ERP Integrations",
            desc: "Reliable two-way webhooks and data pipelines synced with your existing stack.",
          },
          {
            title: "Automated Testing & Docs",
            desc: "CI test coverage, API documentation, and clean handover for internal teams.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Technical Discovery",
            desc: "We map data models, user permissions, and integration contracts upfront.",
          },
          {
            step: "02",
            title: "Iterative Sprints",
            desc: "Two-week delivery sprints with live staging demos so progress is always visible.",
          },
          {
            step: "03",
            title: "QA & Security Hardening",
            desc: "Automated regression tests, load checks, and ISO 27001 aligned security reviews.",
          },
          {
            step: "04",
            title: "Zero-Downtime Launch",
            desc: "Controlled rollout, monitoring dashboards, and ongoing optimization.",
          },
        ],
        faqs: [
          {
            q: "Can you modernize an older legacy application?",
            a: "Yes. We routinely migrate monolithic or spreadsheet-heavy systems to modern cloud web platforms in safe phases.",
          },
          {
            q: "Who owns the source code?",
            a: "You retain 100% intellectual property and repository ownership from day one.",
          },
        ],
      },
      {
        slug: "web-mobile-apps",
        title: "Web & Mobile Apps",
        subtitle: "Responsive web platforms & cross-platform iOS/Android apps",
        desc: "Intuitive web and mobile applications designed around the people who rely on them every day.",
        heroImage:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=85",
        secondaryImage:
          "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
        timeline: "6–14 Weeks",
        engagement: "Web & Mobile Squad",
        tags: ["Web development", "Mobile apps", "React Native", "Flutter"],
        tools: ["React", "Next.js", "React Native", "Flutter", "TypeScript", "GraphQL"],
        highlights: [
          "Responsive web applications and native-feeling iOS & Android mobile apps",
          "Offline-friendly flows, push notifications, and biometric authentication",
          "Fast load times, smooth animations, and accessible component architecture",
        ],
        deliverables: [
          {
            title: "Cross-Platform Mobile Apps",
            desc: "Single-codebase iOS and Android builds with native device integrations.",
          },
          {
            title: "Modern Web Applications",
            desc: "Fast SSR/SPA frontends tuned for SEO, responsiveness, and conversion.",
          },
          {
            title: "Unified Backend & Sync",
            desc: "Shared REST/GraphQL APIs keeping web and mobile state synchronized in real time.",
          },
          {
            title: "App Store & Play Store Release",
            desc: "End-to-end store submission, compliance checks, and crash telemetry setup.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Experience Mapping",
            desc: "We align mobile gestures, offline scenarios, and responsive web breakpoints.",
          },
          {
            step: "02",
            title: "Component & API Build",
            desc: "Parallel frontend, mobile, and API development in testable weekly increments.",
          },
          {
            step: "03",
            title: "Device Lab QA",
            desc: "Testing across real iOS, Android, tablet, and desktop viewports.",
          },
          {
            step: "04",
            title: "Store & Web Launch",
            desc: "Production deployment with analytics, crash reporting, and OTA update readiness.",
          },
        ],
        faqs: [
          {
            q: "Should we choose React Native, Flutter, or native?",
            a: "We recommend the right fit based on your team, UI complexity, and hardware needs—usually React Native or Flutter for faster unified delivery.",
          },
          {
            q: "Do you handle App Store & Google Play publishing?",
            a: "Yes, we manage build signing, store metadata guidance, and review submissions.",
          },
        ],
      },
      {
        slug: "cloud-devops",
        title: "Cloud & DevOps",
        subtitle: "AWS/Azure/GCP architecture, CI/CD pipelines & zero-downtime scale",
        desc: "Secure, scalable cloud infrastructure and automated pipelines that keep your products fast and reliable as you grow.",
        heroImage:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        secondaryImage:
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
        timeline: "3–8 Weeks",
        engagement: "Cloud & Infrastructure",
        tags: ["Cloud migration", "DevOps", "Kubernetes", "CI/CD"],
        tools: ["AWS", "Azure", "Terraform", "Docker", "Kubernetes", "GitHub Actions"],
        highlights: [
          "Automated CI/CD pipelines for confident, repeatable zero-downtime releases",
          "Resilient cloud architecture with centralized logs, metrics, and alerting",
          "Infrastructure-as-Code migrations and ongoing cloud cost optimization",
        ],
        deliverables: [
          {
            title: "Infrastructure as Code (IaC)",
            desc: "Reproducible Terraform/CloudFormation environments across dev, staging, and prod.",
          },
          {
            title: "Automated CI/CD Pipelines",
            desc: "Automated linting, testing, security scans, and canary deployments.",
          },
          {
            title: "Containerization & Orchestration",
            desc: "Docker & Kubernetes / ECS setups tuned for auto-scaling and resilience.",
          },
          {
            title: "Observability & FinOps",
            desc: "Real-time uptime dashboards, alert routing, and cloud spend reduction.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Infrastructure Audit",
            desc: "We review bottlenecks, single points of failure, security posture, and cloud bills.",
          },
          {
            step: "02",
            title: "Architecture Blueprint",
            desc: "We design VPC isolation, auto-scaling groups, backup policies, and DR targets.",
          },
          {
            step: "03",
            title: "Automation & Migration",
            desc: "We codify environments and migrate workloads with zero customer downtime.",
          },
          {
            step: "04",
            title: "Monitoring & Runbooks",
            desc: "We equip your team with telemetry dashboards and incident response playbooks.",
          },
        ],
        faqs: [
          {
            q: "Can you migrate us without weekend downtime?",
            a: "Yes. Using blue-green or canary cutovers and database replication, we migrate production apps seamlessly.",
          },
          {
            q: "Can you also help reduce our current AWS/Azure bill?",
            a: "Definitely—right-sizing compute, caching, and storage policies typically cuts cloud waste by 20–35%.",
          },
        ],
      },
      {
        slug: "ai-automation",
        title: "AI & Automation",
        subtitle: "Enterprise AI copilots, RAG search & smart workflow automation",
        desc: "Practical intelligent features, RAG knowledge systems, and workflow automation that save hours of manual work.",
        heroImage:
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
        secondaryImage:
          "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
        timeline: "4–10 Weeks",
        engagement: "Applied AI Engineering",
        tags: ["AI copilots", "RAG pipelines", "Workflow automation", "Data insights"],
        tools: ["Python", "OpenAI / Gemini", "LangGraph", "pgvector", "FastAPI"],
        highlights: [
          "Applied AI copilots, semantic search, and automated document extraction",
          "Guardrailed RAG pipelines grounded in your private company knowledge base",
          "Automated operational triage, reporting, and human-in-the-loop approvals",
        ],
        deliverables: [
          {
            title: "Private RAG Knowledge Assistants",
            desc: "Accurate Q&A and document copilots with source citations and role permissions.",
          },
          {
            title: "Workflow & Triage Automation",
            desc: "Smart classification, data extraction, and CRM/ERP routing pipelines.",
          },
          {
            title: "Evaluation & Guardrails",
            desc: "Automated accuracy benchmarks, PII redaction, and fallback controls.",
          },
          {
            title: "Decision-Support Dashboards",
            desc: "Clean analytics surfaces turning raw operational data into clear actions.",
          },
        ],
        process: [
          {
            step: "01",
            title: "High-ROI Use Case Audit",
            desc: "We identify repetitive workflows where AI delivers measurable speed and accuracy.",
          },
          {
            step: "02",
            title: "Data & Prompt Prototyping",
            desc: "We test retrieval quality, model selection, and latency on your real documents.",
          },
          {
            step: "03",
            title: "Production Integration",
            desc: "We embed AI into your existing apps with audit logs and human review loops.",
          },
          {
            step: "04",
            title: "Eval & Monitoring",
            desc: "Continuous quality tracking, cost control, and prompt refinement.",
          },
        ],
        faqs: [
          {
            q: "Will our private company data be used to train public models?",
            a: "Never. We deploy enterprise API tiers or private VPC models with strict zero-retention policies.",
          },
          {
            q: "How do you prevent AI hallucinations?",
            a: "We combine strict RAG grounding, source citations, structured outputs, and automated evaluation suites.",
          },
        ],
      },
      {
        slug: "product-engineering",
        title: "Product Engineering",
        subtitle: "Dedicated cross-functional squads from MVP concept to scale",
        desc: "From first concept to launch and beyond, get a dedicated cross-functional squad for your entire product journey.",
        heroImage:
          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        secondaryImage:
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
        timeline: "Ongoing / 6+ Weeks",
        engagement: "Dedicated Product Squad",
        tags: ["Product strategy", "MVP development", "Full-stack", "Ongoing support"],
        tools: ["React", "Node.js", "TypeScript", "Figma", "AWS", "Linear / Jira"],
        highlights: [
          "Rapid MVP validation and architecture built to evolve without throwaway rewrites",
          "Dedicated product designers, full-stack engineers, and QA working as one unit",
          "Continuous post-launch iteration shaped by real customer usage and metrics",
        ],
        deliverables: [
          {
            title: "End-to-End MVP Delivery",
            desc: "Design, frontend, backend, and cloud deployment shipped in cohesive sprints.",
          },
          {
            title: "Embedded Engineering Squad",
            desc: "Senior engineers collaborating directly inside your Slack, GitHub, and standups.",
          },
          {
            title: "Telemetry & Analytics Setup",
            desc: "Product usage tracking so every roadmap decision is backed by data.",
          },
          {
            title: "Scale-Ready Foundations",
            desc: "Clean architecture and automated testing ready for new hires or Series A growth.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Scope & Align",
            desc: "We define launch goals, user personas, and sprint cadence together.",
          },
          {
            step: "02",
            title: "Design & Architect",
            desc: "Clickable flows and clean API schemas come together before heavy build.",
          },
          {
            step: "03",
            title: "Build & Ship Weekly",
            desc: "Working software deployed to staging every sprint for fast feedback.",
          },
          {
            step: "04",
            title: "Iterate & Grow",
            desc: "Post-launch improvements driven by user feedback and product telemetry.",
          },
        ],
        faqs: [
          {
            q: "How quickly can a dedicated Firevy squad start?",
            a: "Typically within 1–2 weeks after scoping your technical stack and sprint priorities.",
          },
          {
            q: "Can we scale the team size up or down?",
            a: "Yes, our engagement model flexes cleanly as you move from MVP launch into growth mode.",
          },
        ],
      },
    ],
  },
  {
    id: "support",
    name: "Support",
    desc: "Lean on our in-house team for quality assurance, security hardening, SEO, and continuous care after launch.",
    image: "/images/our_culture.JPG",
    imageCaption: "QA Engineering, Security Reviews & Ongoing Product Care",
    items: [
      {
        slug: "quality-security",
        title: "Quality & Security",
        subtitle: "Automated QA, ISO 27001 readiness & application hardening",
        desc: "Build confidence into every release with structured automated testing, security reviews, and reliability benchmarking.",
        heroImage:
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
        secondaryImage:
          "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?auto=format&fit=crop&w=1200&q=80",
        timeline: "2–6 Weeks",
        engagement: "QA & Security Engineering",
        tags: ["QA engineering", "Security reviews", "Playwright", "Compliance"],
        tools: ["Playwright", "Cypress", "OWASP ZAP", "SonarQube", "Jest"],
        highlights: [
          "End-to-end automated test suites protecting critical checkout and auth flows",
          "Security-first code reviews, RBAC audits, and OWASP vulnerability remediation",
          "ISO 27001:2013 informed practices for access control, secrets, and audit logging",
        ],
        deliverables: [
          {
            title: "Automated E2E Test Suite",
            desc: "Cross-browser regression tests wired directly into your CI/CD pipeline.",
          },
          {
            title: "Security & Auth Audit",
            desc: "Review of authentication, API rate limiting, headers, and dependency risks.",
          },
          {
            title: "Load & Stress Testing",
            desc: "Simulating peak traffic spikes before major product launches.",
          },
          {
            title: "Prioritized Fix Playbook",
            desc: "Clear severity-ranked remediation tickets—plus hands-on fixes from our team.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Risk & Coverage Audit",
            desc: "We identify fragile user journeys, API exposures, and missing test coverage.",
          },
          {
            step: "02",
            title: "Automated Suite Build",
            desc: "We implement maintainable E2E and API integration tests.",
          },
          {
            step: "03",
            title: "Security Hardening",
            desc: "We patch vulnerabilities and tighten access controls and secrets handling.",
          },
          {
            step: "04",
            title: "Continuous Gatekeeping",
            desc: "Every pull request runs automated checks before reaching production.",
          },
        ],
        faqs: [
          {
            q: "Can you audit an app built by another agency?",
            a: "Yes. We frequently step in to run independent QA, security audits, and stabilization sprints.",
          },
          {
            q: "Do you fix the issues you find?",
            a: "Yes—we deliver both a clear audit report and engineering capacity to resolve findings quickly.",
          },
        ],
      },
      {
        slug: "technical-seo",
        title: "Technical SEO",
        subtitle: "Site architecture, Core Web Vitals, schema & organic visibility",
        desc: "The structural engineering work that helps search engines understand your product—and helps the right customers find it.",
        heroImage:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
        secondaryImage:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
        timeline: "2–4 Weeks",
        engagement: "SEO Audit & Implementation",
        tags: ["Crawlability", "Structured data", "Core Web Vitals", "Organic growth"],
        tools: ["Lighthouse", "Search Console", "Schema.org", "SSR / Prerendering"],
        highlights: [
          "Comprehensive technical audits covering crawl budget, indexing, and rendering",
          "Clean semantic HTML, JSON-LD structured data, and internal linking architecture",
          "Core Web Vitals optimization paired with real-user performance measurement",
        ],
        deliverables: [
          {
            title: "Crawl & Indexation Audit",
            desc: "Fixing canonical tags, broken redirects, sitemap hygiene, and robots rules.",
          },
          {
            title: "Structured Data (JSON-LD)",
            desc: "Rich schema markup for services, articles, FAQs, and product listings.",
          },
          {
            title: "Core Web Vitals Tuning",
            desc: "Improving LCP, INP, and CLS directly in your React/Next.js codebase.",
          },
          {
            title: "Metadata & URL Architecture",
            desc: "Scalable templates for titles, Open Graph tags, and clean semantic slugs.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Technical Crawl",
            desc: "We inspect rendering, status codes, sitemaps, and search console signals.",
          },
          {
            step: "02",
            title: "Impact Prioritization",
            desc: "We rank fixes by organic traffic potential and engineering effort.",
          },
          {
            step: "03",
            title: "Code Implementation",
            desc: "Our engineers ship schema, meta, SSR, and speed improvements directly.",
          },
          {
            step: "04",
            title: "Search Verification",
            desc: "We validate indexation and track Core Web Vitals improvements post-deploy.",
          },
        ],
        faqs: [
          {
            q: "Do you only give recommendations, or do you implement fixes too?",
            a: "We implement the technical fixes directly in your codebase—no endless spreadsheets left on your desk.",
          },
          {
            q: "Can React SPAs rank well on Google?",
            a: "Yes, when paired with proper SSR/prerendering, clean routing, metadata, and fast load performance.",
          },
        ],
      },
      {
        slug: "performance-audits",
        title: "Performance Audits",
        subtitle: "Bundle profiling, database tuning & real-device speed benchmarks",
        desc: "A clear read on where your product is slow, why it bottlenecks under load, and exactly what to fix first.",
        heroImage:
          "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
        secondaryImage:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
        timeline: "1–3 Weeks",
        engagement: "Optimization Sprint",
        tags: ["Profiling", "Bundle review", "DB tuning", "Benchmarks"],
        tools: ["Chrome DevTools", "Lighthouse", "WebPageTest", "Redis", "k6"],
        highlights: [
          "Real-device and network throttling profiling—not lab scores alone",
          "Prioritized engineering fixes ranked by actual user speed and conversion impact",
          "Clear before-and-after benchmarks covering frontend, APIs, and database queries",
        ],
        deliverables: [
          {
            title: "Frontend Bundle & Render Audit",
            desc: "Code-splitting, asset compression, font loading, and render-blocking cleanup.",
          },
          {
            title: "API & Database Profiling",
            desc: "Eliminating N+1 queries, adding smart indexes, and introducing Redis caching.",
          },
          {
            title: "CDN & Caching Strategy",
            desc: "Edge caching headers and image optimization pipelines.",
          },
          {
            title: "Before/After Benchmark Report",
            desc: "Measurable latency, TTFB, and Core Web Vitals gains documented clearly.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Baseline Profiling",
            desc: "We capture flamegraphs, network waterfalls, and slow query logs.",
          },
          {
            step: "02",
            title: "Bottleneck Mapping",
            desc: "We isolate top latency drivers across frontend, network, and backend.",
          },
          {
            step: "03",
            title: "Targeted Optimization",
            desc: "We ship high-impact PRs trimming bundle size and query time.",
          },
          {
            step: "04",
            title: "Regression Guardrails",
            desc: "We add bundle budgets and telemetry alerts so speed stays fast.",
          },
        ],
        faqs: [
          {
            q: "How fast can we see speed improvements?",
            a: "Most teams see measurable load-time drops within the very first week of targeted bundle and query fixes.",
          },
          {
            q: "Do you audit both frontend and backend latency?",
            a: "Yes—true speed requires looking at client rendering, API response times, and database queries together.",
          },
        ],
      },
      {
        slug: "ongoing-support",
        title: "Ongoing Support",
        subtitle: "Retained engineering care, monitoring & continuous product iteration",
        desc: "A dependable in-house team on hand for feature improvements, security updates, and the roadmap items that keep piling up.",
        heroImage: "/images/team.jpeg",
        secondaryImage: "/images/our_culture.JPG",
        timeline: "Monthly Retainer",
        engagement: "Dedicated Support & Care",
        tags: ["Retained support", "Iteration", "Monitoring", "SLA Care"],
        tools: ["24/7 Uptime Alerts", "Sentry", "Datadog", "Shared Backlog", "GitHub"],
        highlights: [
          "Predictable monthly engineering & design capacity for updates and new features",
          "Proactive uptime monitoring, dependency patching, and rapid incident response",
          "A shared, transparent backlog you can reprioritize at any time",
        ],
        deliverables: [
          {
            title: "Shared Priority Backlog",
            desc: "Queue UI tweaks, new landing pages, API updates, and bug fixes without long SOWs.",
          },
          {
            title: "Proactive Maintenance",
            desc: "Scheduled framework, package, and security patches to prevent technical debt.",
          },
          {
            title: "24/7 Uptime & Error Monitoring",
            desc: "Automated alerts and fast triage before users notice disruption.",
          },
          {
            title: "Monthly Health Summary",
            desc: "Clear reporting on uptime, shipped improvements, and remaining hours.",
          },
        ],
        process: [
          {
            step: "01",
            title: "Codebase Onboarding",
            desc: "We review your repos, staging environments, and deployment workflow.",
          },
          {
            step: "02",
            title: "Monitoring Setup",
            desc: "We wire error tracking, uptime checks, and backup verification.",
          },
          {
            step: "03",
            title: "Continuous Shipping",
            desc: "Weekly improvements, bug fixes, and feature enhancements shipped smoothly.",
          },
          {
            step: "04",
            title: "Quarterly Reviews",
            desc: "We review product health and plan upcoming roadmap priorities together.",
          },
        ],
        faqs: [
          {
            q: "Do we need to have built our original site with Firevy.Co?",
            a: "Not at all. We routinely onboard existing React, Next.js, Node.js, mobile, and cloud platforms.",
          },
          {
            q: "Are unused support hours flexible?",
            a: "Yes—our retainers are structured around transparent monthly capacity with clear priority planning.",
          },
        ],
      },
    ],
  },
];

export const servicesProcessSteps = [
  {
    number: "01",
    title: "Discovery & Alignment",
    timeline: "Week 1",
    desc: "We unpack business objectives, user journeys, and technical constraints so everyone agrees on what success looks like.",
  },
  {
    number: "02",
    title: "Architecture & UX Craft",
    timeline: "Weeks 2–3",
    desc: "Interactive prototypes, clean system architecture, and design tokens come together before heavy code begins.",
  },
  {
    number: "03",
    title: "Iterative Build & QA",
    timeline: "Weekly Sprints",
    desc: "Cross-functional engineers ship tested code to live staging environments every week with full visibility.",
  },
  {
    number: "04",
    title: "Launch & Ongoing Care",
    timeline: "Post-Launch",
    desc: "Zero-downtime deployment, SEO & speed checks, and continuous iteration as your users and business grow.",
  },
];

export const engagementModels = [
  {
    number: "01",
    tag: "Most popular",
    title: "Dedicated Product Squad",
    desc: "An embedded team of designers, full-stack engineers, and QA working directly inside your workflow on an ongoing roadmap.",
  },
  {
    number: "02",
    tag: "Defined scope",
    title: "Fixed-Milestone Builds",
    desc: "Clear scope, timeline, and deliverables for new web platforms, mobile apps, or brand and design system launches.",
  },
  {
    number: "03",
    tag: "Long-term care",
    title: "Retained Support & SEO",
    desc: "Predictable monthly capacity for continuous product improvements, cloud reliability, security updates, and technical SEO.",
  },
];

export const servicesFaqs = [
  {
    q: "How long does a typical web, software, or design project take?",
    a: "Focused UX/brand sprints typically take 3–6 weeks, marketing or CMS platforms take 4–8 weeks, and full custom web/mobile products take 8–16 weeks depending on integrations and scope.",
  },
  {
    q: "Can we work directly with your designers and engineers?",
    a: "Yes—at Firevy.Co there are no account-manager gatekeepers. You collaborate directly with the specialists building your product via Slack, weekly demos, and shared boards.",
  },
  {
    q: "How do you handle security, code ownership, and IP?",
    a: "Firevy.Co follows ISO 27001:2013 aligned security practices. All repositories, Figma design files, and intellectual property belong 100% to your company.",
  },
  {
    q: "Do you support products after launch?",
    a: "Yes. Most partners stay with us through our Ongoing Support, Cloud & DevOps, or Technical SEO retainers to keep evolving their platform safely.",
  },
];

export const studioPosts = [
  {
    slug: "how-to-write-a-product-brief-that-actually-gets-built",
    title: "How to write a product brief that actually gets built",
    excerpt:
      "A practical template for turning a fuzzy idea into a scope your team can genuinely ship.",
    read: "8 min read",
    tag: "Strategy",
    tone: "blue",
    initials: "PB",
  },
  {
    slug: "design-systems-that-survive-their-second-year",
    title: "Design systems that survive their second year",
    excerpt:
      "Why tokens, naming and governance matter far more than the component library itself.",
    read: "6 min read",
    tag: "Design",
    tone: "mint",
    initials: "DS",
  },
  {
    slug: "custom-software-or-off-the-shelf-a-fair-comparison",
    title: "Custom software or off-the-shelf? A fair comparison",
    excerpt:
      "A clear-eyed way to decide where engineering time actually pays back for your business.",
    read: "5 min read",
    tag: "Engineering",
    tone: "lavender",
    initials: "CS",
  },
  {
    slug: "what-good-technical-seo-looks-like-after-launch",
    title: "What good technical SEO looks like after launch",
    excerpt:
      "Speed, structure and content hygiene — the unglamorous work that quietly compounds.",
    read: "4 min read",
    tag: "Support",
    tone: "sand",
    initials: "SE",
  },
];

export const servicesPageCta = {
  eyebrow: "Do you like what you see?",
  titleLines: ["Let’s build", "what’s next"],
  action: { label: "Start a project", to: "/contact" },
};

/** Flattened lookup used by the /services/:slug detail view. */
export const expertiseIndex = expertiseGroups.reduce((acc, group) => {
  group.items.forEach((item) => {
    acc[item.slug] = { ...item, group: group.name, groupId: group.id };
  });
  return acc;
}, {});
