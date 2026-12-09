export const portfolioCategories = [
  "All",
  "Enterprise Software",
  "Cloud & DevOps",
  "AI & Data",
  "Web & Mobile",
  "Cybersecurity",
];

export const projects = [
  {
    slug: "nexaflow-enterprise-erp-portal",
    category: "Enterprise Software",
    title: "Unified ERP & operations portal for multi-region teams.",
    client: "NexaFlow Systems",
    industry: "B2B SaaS & Operations",
    year: "2026",
    color: "blue",
    initials: "NX",
    featured: true,
    metric: "48% faster order-to-invoice cycle",
    description:
      "Replaced fragmented legacy spreadsheets and siloed tools with a role-based cloud ERP platform connecting finance, procurement, and delivery.",
    challenge:
      "Regional branches relied on disconnected legacy databases and manual CSV exports, causing slow billing cycles and limited visibility for leadership.",
    solution:
      "We engineered a centralized web platform with modular microservices, real-time inventory and billing sync, and role-based executive dashboards.",
    outcomes: [
      { value: "48%", label: "Faster cycle time" },
      { value: "99.95%", label: "Uptime SLA" },
      { value: "14K+", label: "Daily active users" },
    ],
    deliverables: [
      "Legacy modernization",
      "Custom ERP architecture",
      "Role-based dashboards",
    ],
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    slug: "vantage-ai-ticket-triage-automation",
    category: "AI & Data",
    title: "AI-assisted IT ticket triage & compliance reporting.",
    client: "Vantage Data Desk",
    industry: "FinTech & Compliance",
    year: "2026",
    color: "lavender",
    initials: "VD",
    featured: false,
    metric: "62% reduction in manual triage",
    description:
      "An enterprise automation layer that classifies incoming service requests, flags audit anomalies, and surfaces real-time operational insights.",
    challenge:
      "Support and compliance teams spent hundreds of hours weekly sorting incoming tickets, verifying logs, and compiling recurring regulatory reports.",
    solution:
      "We implemented an intelligent classification pipeline integrated with existing ITSM tools, complete with human-in-the-loop review and automated audit trails.",
    outcomes: [
      { value: "62%", label: "Less manual triage" },
      { value: "96%", label: "Routing accuracy" },
      { value: "3.5x", label: "Faster audit prep" },
    ],
    deliverables: [
      "AI workflow integration",
      "Data pipeline engineering",
      "Compliance dashboard",
    ],
    tech: ["Python", "FastAPI", "React", "PostgreSQL", "Azure OpenAI"],
  },
  {
    slug: "medpulse-patient-clinician-suite",
    category: "Web & Mobile",
    title: "Cross-platform patient & clinician scheduling suite.",
    client: "MedPulse Health IT",
    industry: "Healthcare IT",
    year: "2025",
    color: "mint",
    initials: "MP",
    featured: false,
    metric: "40% fewer missed appointments",
    description:
      "A HIPAA-ready web and mobile portal unifying appointment booking, telehealth sessions, and live clinical status updates.",
    challenge:
      "Patients struggled with clunky legacy portals on mobile devices, while clinicians lacked synchronized scheduling across clinic locations.",
    solution:
      "We built responsive web and native mobile apps backed by a unified FHIR-compliant API layer with biometric login and automated reminders.",
    outcomes: [
      { value: "4.9★", label: "Mobile app rating" },
      { value: "40%", label: "Fewer no-shows" },
      { value: "<1.2s", label: "Median load time" },
    ],
    deliverables: [
      "Web & mobile engineering",
      "UI/UX design system",
      "Healthcare API integration",
    ],
    tech: ["React", "React Native", "TypeScript", "FHIR API", "AWS"],
  },
  {
    slug: "cargolink-cloud-devops-migration",
    category: "Cloud & DevOps",
    title: "Zero-downtime AWS migration & automated CI/CD.",
    client: "CargoLink Logistics",
    industry: "Supply Chain & Fleet",
    year: "2025",
    color: "sky",
    initials: "CL",
    featured: false,
    metric: "65% faster production releases",
    description:
      "Migrated on-premise monolithic workloads to containerized cloud infrastructure with automated deployments and 24/7 observability.",
    challenge:
      "Manual server deployments caused weekend maintenance windows, inconsistent staging environments, and rising infrastructure overhead.",
    solution:
      "We containerized core services using infrastructure-as-code, introduced canary CI/CD pipelines, and rolled out centralized telemetry and alerting.",
    outcomes: [
      { value: "65%", label: "Faster releases" },
      { value: "34%", label: "Lower cloud spend" },
      { value: "0", label: "Release outages" },
    ],
    deliverables: [
      "Cloud migration",
      "Terraform IaC",
      "CI/CD & observability",
    ],
    tech: ["Kubernetes", "Terraform", "Docker", "GitHub Actions", "Datadog"],
  },
  {
    slug: "shieldgrid-zero-trust-security",
    category: "Cybersecurity",
    title: "Zero-trust SSO, API gateway & SOC 2 readiness.",
    client: "ShieldGrid FinServ",
    industry: "Banking & Insurance",
    year: "2025",
    color: "rose",
    initials: "SG",
    featured: false,
    metric: "100% SOC 2 Type II audit pass",
    description:
      "Hardened customer-facing APIs and internal consoles with centralized SSO, granular RBAC, automated security scanning, and audit logging.",
    challenge:
      "Rapid product growth left multiple internal tools with inconsistent authentication rules and manual access provisioning prior to enterprise audits.",
    solution:
      "We deployed an enterprise API gateway with centralized identity federation, secrets management, WAF rules, and automated compliance checks in CI.",
    outcomes: [
      { value: "100%", label: "Audit readiness" },
      { value: "85%", label: "Faster security reviews" },
      { value: "24/7", label: "Threat telemetry" },
    ],
    deliverables: [
      "Security architecture",
      "SSO & RBAC rollout",
      "Automated QA & pen-test fixes",
    ],
    tech: ["Okta OIDC", "Kong Gateway", "HashiCorp Vault", "AWS WAF", "SonarQube"],
  },
  {
    slug: "omnitrade-b2b-commerce-platform",
    category: "Enterprise Software",
    title: "Real-time B2B ordering portal synced with ERPs.",
    client: "OmniTrade Wholesale",
    industry: "Retail & Distribution",
    year: "2024",
    color: "amber",
    initials: "OM",
    featured: false,
    metric: "31% higher repeat order volume",
    description:
      "A high-throughput B2B procurement platform featuring tiered contract pricing, live warehouse stock visibility, and automated ERP sync.",
    challenge:
      "Wholesale buyers had to email account reps for custom pricing and live stock checks, slowing down bulk reorders and fulfillment.",
    solution:
      "We built a self-service B2B commerce portal connected via event-driven webhooks to regional warehouses for instant inventory and invoice tracking.",
    outcomes: [
      { value: "31%", label: "More repeat orders" },
      { value: "99.6%", label: "Stock sync accuracy" },
      { value: "180+", label: "Connected depots" },
    ],
    deliverables: [
      "B2B web platform",
      "ERP webhook engine",
      "Performance engineering",
    ],
    tech: ["Next.js", "Go", "Redis", "PostgreSQL", "Kafka"],
  },
];

export const portfolioStats = [
  { value: "35+", label: "Enterprise & SaaS products shipped" },
  { value: "99.95%", label: "Production availability across systems" },
  { value: "40%", label: "Average faster release & workflow speed" },
  { value: "24/7", label: "Cloud monitoring & lifecycle support" },
];
