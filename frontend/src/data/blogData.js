import teamImg from "../assets/about/team.jpeg";
import cultureImg from "../assets/about/our_culture.JPG";
import officeImg from "../assets/studio-office.jpg";
import tushilImg from "../assets/about/Tushil_mayani.JPG";
import yashImg from "../assets/about/Yash_Mayani.JPG";
import sahajImg from "../assets/about/Sahaj_Maniya.JPG";
import purviImg from "../assets/about/Purvi.JPG";
import rutvikImg from "../assets/about/Rutvik.JPG";
import hirenImg from "../assets/about/Hiren.JPG";
import kreniImg from "../assets/about/Kreni.jpg";

export const BLOG_CATEGORIES = [
  "All",
  "Web Design",
  "Web Development",
  "Branding",
  "AI & Automation",
  "News & Culture",
];

export const blogPosts = [
  {
    slug: "how-to-write-a-product-brief-that-actually-gets-built",
    title: "How to write a product brief that actually gets built",
    excerpt:
      "A practical template for turning a fuzzy idea into a focused scope your design and engineering team can genuinely ship.",
    category: "Web Design",
    readTime: "8 min read",
    date: "Dec 2026",
    featured: true,
    coverImage: teamImg,
    tags: ["Product Strategy", "Discovery", "Scoping"],
    author: {
      name: "Tushil Mayani",
      role: "CEO & Co-Founder",
      avatar: tushilImg,
      bio: "Co-founder at Firevy.Co, helping ambitious founders and enterprise leaders turn complex ideas into dependable digital products.",
    },
    intro:
      "Most software projects don't stall during coding—they stall in week one because nobody wrote down what success actually looks like. A great product brief isn't a 40-page specification; it's a sharp, honest alignment document.",
    keyTakeaways: [
      "Start with the user friction and business outcome before listing features.",
      "Separate launch-critical must-haves from phase-two nice-to-haves.",
      "Define constraints—integrations, compliance, and timeline—upfront.",
    ],
    sections: [
      {
        id: "problem-before-features",
        heading: "Start with the problem, not a feature wishlist",
        paragraphs: [
          "When teams open a brief with a long checklist of screens and toggles, designers and engineers end up guessing the intent behind each request. Instead, dedicate the first half-page to the workflow bottleneck you are removing and who feels it every day.",
          "At Firevy.Co, we ask stakeholders to describe what happens on a Tuesday morning before and after the product exists. That single shift exposes redundant approvals, manual spreadsheet handoffs, and hidden edge cases immediately.",
        ],
        quote:
          "Clarity in the brief is the cheapest way to save six weeks of rework during engineering.",
      },
      {
        id: "shape-your-first-release",
        heading: "Scope a first release you can measure",
        paragraphs: [
          "Every successful platform we've shipped started with a disciplined v1. Grouping capabilities into Core Launch, Fast Follow, and Future Exploration keeps momentum high and budgets predictable.",
        ],
        checklist: [
          "One primary user persona and one core job-to-be-done",
          "Three measurable launch metrics (speed, adoption, or time saved)",
          "Explicit list of third-party APIs, ERPs, or auth providers",
        ],
      },
      {
        id: "handoff-to-design-and-build",
        heading: "Leave room for design and engineering discovery",
        paragraphs: [
          "The best briefs set clear guardrails without dictating pixel layouts or database schemas prematurely. Give your product squad room to prototype, challenge assumptions, and propose simpler technical paths.",
        ],
      },
    ],
  },
  {
    slug: "design-systems-that-survive-their-second-year",
    title: "Design systems that survive their second year",
    excerpt:
      "Why semantic tokens, naming discipline, and lightweight governance matter far more than having 200 Figma variants.",
    category: "Web Design",
    readTime: "6 min read",
    date: "Nov 2026",
    featured: false,
    coverImage: cultureImg,
    tags: ["Design Systems", "UI Craft", "Figma"],
    author: {
      name: "Purvi Pipaliya",
      role: "QA & Design Systems Lead",
      avatar: purviImg,
      bio: "Leads interface quality and component consistency across Firevy's web and mobile engagements.",
    },
    intro:
      "Almost every growing product team builds a UI kit with enthusiasm—and watches it quietly fracture twelve months later. The culprit is rarely visual taste; it's missing semantic foundations and unclear ownership.",
    keyTakeaways: [
      "Name tokens by role (surface, border, accent-ink) rather than hex values.",
      "Keep component APIs small so engineers actually enjoy using them.",
      "Treat accessibility contrast and focus states as non-negotiable defaults.",
    ],
    sections: [
      {
        id: "semantic-tokens-first",
        heading: "Tokens are the contract between Figma and code",
        paragraphs: [
          "If your button background is called 'lime-300' in Figma and '--accent-primary' in CSS, drift is guaranteed. Sharing one semantic vocabulary across design variables and CSS custom properties makes light mode, dark mode, and brand refreshes effortless.",
          "Notice how a lean set of 12–16 semantic tokens covers 90% of real product surfaces without overwhelming new contributors.",
        ],
      },
      {
        id: "governance-without-red-tape",
        heading: "Lightweight governance beats strict policing",
        paragraphs: [
          "When updating a component requires a three-week committee review, product squads invent one-off overrides. Instead, pair a small core maintainer group with bi-weekly 20-minute pattern critiques.",
        ],
        checklist: [
          "Document when NOT to use a component alongside usage examples",
          "Ship Figma and React updates together in the same release note",
          "Audit live product screens quarterly to retire unused variants",
        ],
      },
    ],
  },
  {
    slug: "custom-software-or-off-the-shelf-a-fair-comparison",
    title: "Custom software or off-the-shelf? A fair comparison",
    excerpt:
      "A clear-eyed framework for deciding where bespoke engineering pays back—and where SaaS tools win hands down.",
    category: "Web Development",
    readTime: "5 min read",
    date: "Nov 2026",
    featured: false,
    coverImage: "/images/portfolio/data-analytics-website.png",
    tags: ["Architecture", "SaaS", "Engineering"],
    author: {
      name: "Yash Mayani",
      role: "CTO & Co-Founder",
      avatar: yashImg,
      bio: "Architects cloud-native platforms, custom enterprise systems, and applied AI workflows at Firevy.Co.",
    },
    intro:
      "As a custom software studio, you might expect us to recommend bespoke code for everything. In reality, building custom software where an off-the-shelf tool already excels is one of the fastest ways to waste capital.",
    keyTakeaways: [
      "Buy commodity workflows like payroll, accounting, and standard CRM.",
      "Build custom software where your workflow IS your competitive advantage.",
      "Consider hybrid architectures that connect SaaS APIs to a tailored portal.",
    ],
    sections: [
      {
        id: "when-saas-wins",
        heading: "Where off-the-shelf tools clearly win",
        paragraphs: [
          "If a business process follows industry-standard rules—invoicing, email marketing, HR payroll—proven SaaS platforms bring compliance updates and battle-tested UX out of the box.",
        ],
      },
      {
        id: "when-custom-pays-back",
        heading: "When custom software compounds in value",
        paragraphs: [
          "Once teams stitch together four disconnected spreadsheets, brittle Zapier zaps, and manual approvals to serve customers, per-seat SaaS pricing and operational friction skyrocket. That's where a focused custom portal pays back within months.",
        ],
        quote:
          "Own the software that touches your core customer promise; rent everything else.",
      },
    ],
  },
  {
    slug: "what-good-technical-seo-looks-like-after-launch",
    title: "What good technical SEO looks like after launch",
    excerpt:
      "Speed, semantic structure, and crawl hygiene — the unglamorous engineering work that quietly compounds organic traffic.",
    category: "Web Development",
    readTime: "4 min read",
    date: "Oct 2026",
    featured: false,
    coverImage: "/images/portfolio/team-collaboration-app.png",
    tags: ["Technical SEO", "Core Web Vitals", "Performance"],
    author: {
      name: "Rutvik Vastarpara",
      role: "MERN & Web Lead",
      avatar: rutvikImg,
      bio: "Full-stack lead focused on high-speed React architectures, clean APIs, and production Core Web Vitals.",
    },
    intro:
      "Launch day is not the finish line for search visibility. Even the sharpest visual redesign can lose rankings overnight if canonical URLs, heading hierarchy, and render performance are treated as an afterthought.",
    keyTakeaways: [
      "Keep LCP under 2.0s by preloading hero fonts and sizing media properly.",
      "Preserve URL equity with clean 301 redirect maps before switching DNS.",
      "Use structured JSON-LD schema for articles, FAQs, and services.",
    ],
    sections: [
      {
        id: "speed-is-ux",
        heading: "Core Web Vitals are user experience metrics",
        paragraphs: [
          "Optimizing Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) doesn't just please search crawlers—it directly lifts conversion rates on mobile connections.",
        ],
        checklist: [
          "Serve responsive WebP/AVIF imagery with explicit aspect ratios",
          "Eliminate layout-shifting webfont flashes with font-display: swap",
          "Audit bundle chunks so initial route hydration stays lean",
        ],
      },
    ],
  },
  {
    slug: "why-we-design-with-real-content-first",
    title: "Why we design with real content first (and ditch lorem ipsum)",
    excerpt:
      "Placeholder text hides hierarchy flaws until it's too late. Designing around authentic copy produces sharper, calmer interfaces.",
    category: "Web Design",
    readTime: "6 min read",
    date: "Oct 2026",
    featured: false,
    coverImage: officeImg,
    tags: ["UX Writing", "Typography", "Editorial Design"],
    author: {
      name: "Purvi Pipaliya",
      role: "QA & Design Systems Lead",
      avatar: purviImg,
      bio: "Leads interface quality and component consistency across Firevy's web and mobile engagements.",
    },
    intro:
      "Layouts built around tidy three-word lorem ipsum headings almost always break the moment real product names, legal disclaimers, or multi-line metrics arrive. Content-first design flips the order.",
    keyTakeaways: [
      "Draft real headlines and microcopy directly inside early wireframes.",
      "Test every card component against both short and unexpectedly long titles.",
      "Typography scale should carry hierarchy before adding heavy borders or shadows.",
    ],
    sections: [
      {
        id: "type-as-architecture",
        heading: "Typography is 80% of web design",
        paragraphs: [
          "When you strip away decorative gradients, what remains is proportion, whitespace, and type rhythm. Using a disciplined grotesk typeface with tight display tracking and generous body line-height gives pages immediate authority.",
        ],
      },
    ],
  },
  {
    slug: "branding-for-digital-products-beyond-the-logo",
    title: "Branding for digital products: going far beyond the logo",
    excerpt:
      "How motion, microcopy, corner geometry, and contrast create a brand users recognize before they even spot your wordmark.",
    category: "Branding",
    readTime: "7 min read",
    date: "Sep 2026",
    featured: false,
    coverImage: "/images/portfolio/career-counseling-portal.png",
    tags: ["Brand Identity", "Visual Language", "Art Direction"],
    author: {
      name: "Tushil Mayani",
      role: "CEO & Co-Founder",
      avatar: tushilImg,
      bio: "Co-founder at Firevy.Co, helping ambitious founders and enterprise leaders turn complex ideas into dependable digital products.",
    },
    intro:
      "A logo in the top-left corner can't carry an entire brand experience on its own. On the web, your brand is how buttons respond, how photography is framed, and how confident your empty states feel.",
    keyTakeaways: [
      "Pair a restrained monochrome base with one unmistakable signature accent.",
      "Use consistent corner radii and cutout motifs across cards and CTAs.",
      "Align product UI microcopy with your marketing voice.",
    ],
    sections: [
      {
        id: "memorable-restraint",
        heading: "Restraint makes signature moments stand out",
        paragraphs: [
          "Instead of painting every banner in five competing gradients, pairing deep obsidian blacks and crisp off-whites with a single electric lime accent makes interactive elements impossible to miss.",
        ],
      },
    ],
  },
  {
    slug: "practical-rag-pipelines-for-enterprise-teams",
    title: "Practical RAG pipelines for enterprise teams without the hype",
    excerpt:
      "How to ground AI assistants in private company documentation with source citations, role permissions, and measurable accuracy.",
    category: "AI & Automation",
    readTime: "9 min read",
    date: "Sep 2026",
    featured: false,
    coverImage: "/images/portfolio/sharepoint-power-platform.png",
    tags: ["Applied AI", "RAG", "Enterprise Search"],
    author: {
      name: "Yash Mayani",
      role: "CTO & Co-Founder",
      avatar: yashImg,
      bio: "Architects cloud-native platforms, custom enterprise systems, and applied AI workflows at Firevy.Co.",
    },
    intro:
      "Enterprise teams don't want a generic chatbot that invents confident answers. They need retrieval-augmented generation (RAG) wired directly to verified internal PDFs, SharePoint libraries, and ticket histories.",
    keyTakeaways: [
      "Chunking strategy and hybrid keyword+vector search matter more than prompt tricks.",
      "Always surface clickable source citations so humans can verify in seconds.",
      "Enforce existing user RBAC permissions at retrieval time.",
    ],
    sections: [
      {
        id: "evaluation-before-launch",
        heading: "Build an evaluation harness before shipping to users",
        paragraphs: [
          "Before rolling out an internal AI copilot, curate 50 real employee questions with verified ground-truth answers. Every time you tweak chunk sizes or rerankers, run the benchmark to prove retrieval actually improved.",
        ],
      },
    ],
  },
  {
    slug: "zero-downtime-cloud-migrations-playbook",
    title: "The zero-downtime cloud migration playbook for growing platforms",
    excerpt:
      "Blue-green cutovers, database replication, and rollback drills that let engineering teams modernize infrastructure during business hours.",
    category: "Web Development",
    readTime: "7 min read",
    date: "Aug 2026",
    featured: false,
    coverImage: "/images/portfolio/sharepoint-migration.png",
    tags: ["Cloud & DevOps", "AWS", "Infrastructure"],
    author: {
      name: "Rutvik Vastarpara",
      role: "MERN & Web Lead",
      avatar: rutvikImg,
      bio: "Full-stack lead focused on high-speed React architectures, clean APIs, and production Core Web Vitals.",
    },
    intro:
      "Midnight maintenance windows and weekend war rooms shouldn't be the norm. With Infrastructure-as-Code and progressive traffic shifting, migrating production workloads can be calm and reversible.",
    keyTakeaways: [
      "Codify every VPC, security group, and bucket in Terraform first.",
      "Rehearse cutover and rollback twice in staging before touching production.",
      "Monitor p95 latency and error rates in real time as traffic shifts.",
    ],
    sections: [
      {
        id: "reversible-cutovers",
        heading: "Make every migration step reversible",
        paragraphs: [
          "The secret to calm deployments is ensuring you can route traffic back to the previous healthy stack in under 60 seconds if unexpected telemetry spikes appear.",
        ],
      },
    ],
  },
  {
    slug: "building-a-high-ownership-engineering-culture",
    title: "Inside Firevy: building a high-ownership studio culture since 2002",
    excerpt:
      "How direct client collaboration, open feedback, and continuous learning keep our multidisciplinary teams curious and accountable.",
    category: "News & Culture",
    readTime: "5 min read",
    date: "Aug 2026",
    featured: false,
    coverImage: "/images/our_culture.JPG",
    tags: ["Studio Culture", "Team", "Leadership"],
    author: {
      name: "Sahaj Maniya",
      role: "HR Lead",
      avatar: sahajImg,
      bio: "Shapes people operations, transparent collaboration, and team growth across Firevy.Co.",
    },
    intro:
      "Technology stacks change every few years, yet the studios that thrive for over two decades share one trait: people who genuinely care about the craft and the teammate sitting beside them.",
    keyTakeaways: [
      "No account-manager telephone game—designers and engineers talk directly with clients.",
      "Weekly demo Fridays celebrate shipped craft and honest retrospectives.",
      "Invest in mentorship so junior talent grows into confident system owners.",
    ],
    sections: [
      {
        id: "ownership-over-layers",
        heading: "Direct ownership makes better software",
        paragraphs: [
          "When engineers hear a founder explain why a workflow hurts their customers, technical decisions immediately sharpen. Removing unnecessary layers speeds up delivery and builds real pride in the outcome.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-website-feel-effortless",
    title: "What makes a website feel effortless? 8 details we look for",
    excerpt:
      "From responsive fluid grids to purposeful micro-interactions, here is what separates memorable digital experiences from noisy templates.",
    category: "Web Design",
    readTime: "6 min read",
    date: "Jul 2026",
    featured: false,
    coverImage: "/images/portfolio/job-portal-website.png",
    tags: ["Web Design", "UI/UX", "Motion"],
    author: {
      name: "Hiren Rajani",
      role: "Sr. BDR — Digital Strategy",
      avatar: hirenImg,
      bio: "Guides global partners from discovery workshops to high-converting digital experiences.",
    },
    intro:
      "Visitors decide within seconds whether a company feels trustworthy and modern. Often that impression comes from subtle craft choices—how fast the first paint lands, how clean the spacing feels, and whether interactions respect their attention.",
    keyTakeaways: [
      "Generous whitespace lets bold headlines breathe.",
      "Motion should clarify spatial transitions, never delay clicks.",
      "Clear next-step CTAs belong naturally at the end of every story.",
    ],
    sections: [
      {
        id: "motion-with-purpose",
        heading: "Tactile feedback without visual clutter",
        paragraphs: [
          "Subtle image scale on hover, crisp underline reveals, and smooth pill transitions give a site physical warmth while keeping navigation instantaneous.",
        ],
      },
    ],
  },
  {
    slug: "personal-branding-websites-for-founders",
    title: "Why founders and studios need more than a social profile",
    excerpt:
      "Social algorithms shift every quarter. Owning a fast, editorial web presence compounds trust, authority, and inbound leads.",
    category: "Branding",
    readTime: "5 min read",
    date: "Jul 2026",
    featured: false,
    coverImage: kreniImg,
    tags: ["Personal Brand", "Strategy", "Web Presence"],
    author: {
      name: "Tushil Mayani",
      role: "CEO & Co-Founder",
      avatar: tushilImg,
      bio: "Co-founder at Firevy.Co, helping ambitious founders and enterprise leaders turn complex ideas into dependable digital products.",
    },
    intro:
      "LinkedIn and X are wonderful distribution channels, yet they compress every company into the exact same feed card. Your own website is the one space where narrative, proof, and visual identity work entirely on your terms.",
    keyTakeaways: [
      "Publish deep case studies and field notes on a domain you own.",
      "Pair social distribution with clear landing paths for high-intent visitors.",
      "Keep your studio voice human, specific, and free of corporate buzzwords.",
    ],
    sections: [
      {
        id: "owned-editorial-hub",
        heading: "Turn your blog into a living proof-of-work archive",
        paragraphs: [
          "Prospective clients rarely hire an agency based on buzzwords. Reading how your team solves real architecture, UX, and SEO problems builds conviction before the first discovery call.",
        ],
      },
    ],
  },
  {
    slug: "automating-qa-without-slowing-down-sprints",
    title: "Automating QA without slowing down weekly product sprints",
    excerpt:
      "How Playwright smoke suites, visual checks, and pragmatic code reviews catch regressions before customers ever see them.",
    category: "AI & Automation",
    readTime: "6 min read",
    date: "Jun 2026",
    featured: false,
    coverImage: "/images/portfolio/hrms-app-services.png",
    tags: ["QA Automation", "Playwright", "CI/CD"],
    author: {
      name: "Purvi Pipaliya",
      role: "QA & Design Systems Lead",
      avatar: purviImg,
      bio: "Leads interface quality and component consistency across Firevy's web and mobile engagements.",
    },
    intro:
      "Fast shipping and rock-solid quality aren't opposites. When critical user journeys are protected by automated end-to-end checks on every pull request, teams deploy on Fridays with confidence.",
    keyTakeaways: [
      "Automate the top 10 revenue and auth flows first rather than chasing 100% brittle UI coverage.",
      "Run fast smoke checks in CI and deeper regression suites nightly.",
      "Pair automated alerts with clear, reproducible bug reports.",
    ],
    sections: [
      {
        id: "high-signal-testing",
        heading: "Focus automation on high-signal user paths",
        paragraphs: [
          "Testing login, checkout, permission boundaries, and core form submissions catches 90% of costly production incidents while keeping CI pipelines under five minutes.",
        ],
      },
    ],
  },
];

export const blogPostMap = blogPosts.reduce((acc, post) => {
  acc[post.slug] = post;
  return acc;
}, {});
