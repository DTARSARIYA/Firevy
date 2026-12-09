import teamImg from "../assets/about/team.jpeg";
import tushilImg from "../assets/about/Tushil_mayani.JPG";
import yashImg from "../assets/about/Yash_Mayani.JPG";
import sahajImg from "../assets/about/Sahaj_Maniya.JPG";
import purviImg from "../assets/about/Purvi.JPG";
import rutvikImg from "../assets/about/Rutvik.JPG";
import hirenImg from "../assets/about/Hiren.JPG";
import cultureImg from "../assets/about/our_culture.JPG";
import kreniImg from "../assets/about/Kreni.jpg";
import aarchiImg from "../assets/about/Aarchi.JPG";
import selviImg from "../assets/about/Selvi.JPG";

/**
 * Structured content for the Firevy About Us page (/about).
 * Sourced from Firevy.Co company & team resources.
 */

export const aboutHeroContent = {
  label: "About Firevy.Co",
  titleLines: [
    "We shape digital",
    "solutions built around",
    "people & craft",
  ],
  lead: "Firevy.Co provides the solutions you need to innovate and accelerate business—combining over two decades of software engineering expertise with human-centric design.",
  body: "Established in 2002 and ISO 27001:2013 certified, our devoted team partners with enterprises, ISVs, digital agencies, and startups worldwide to deliver dependable web, mobile, cloud, and AI solutions.",
  ctaLabel: "Get to know our approach",
  ctaHref: "#our-approach",
  studioBannerUrl: teamImg,
  bannerEyebrow: "FIREVY.CO",
  bannerStatement: "We Create, We Enhance, We Deliver.",
  bannerTags: [
    "ISO 27001:2013",
    "Established 2002",
    "23+ Years Experience",
    "Global Delivery",
  ],
};

export const heroPrinciples = [
  { number: "01", label: "Transparency & integrity" },
  { number: "02", label: "Passion for excellence" },
  { number: "03", label: "Customer sovereignty" },
];

export const storyContent = {
  eyebrow: "About Firevy.Co",
  titleStart: "More than expected",
  titleAccent: "— that’s Firevy.Co.",
  lead: "Firevy.Co is an ISO 27001:2013 certified Web & Mobile App Development Company established in 2002, delivering digital transformation across industries and borders.",
  paragraphs: [
    "We offer a wide range of IT services and domain-specific solutions to Enterprises, ISVs, Digital Agencies, and Startups. Our devoted and passionate team combines industry best practices with deep technology expertise and business domain knowledge to build high-end software innovations.",
    "At Firevy.Co, we have nurtured a culture that inspires innovation and creativity—creating a young, open, yet professional and hardworking environment where team members take ownership and grow with every project they ship.",
  ],
  visionHeading: "Our Vision & Mission",
  visionText:
    "Our vision is to empower our customers to achieve more and become one of the most customer-centric technology companies. Our mission is to provide our clients with precise digital services and solutions at the best possible value.",
  notes: [
    {
      label: "Focus",
      value: "Web, Mobile, Cloud & Enterprise AI Solutions",
    },
    {
      label: "Certification",
      value: "ISO 27001:2013 Certified Engineering",
    },
    {
      label: "Established",
      value: "2002 — 23+ years of technology experience",
    },
  ],
  metrics: [
    { value: "23+", label: "Years of technology experience" },
    { value: "2800+", label: "Satisfied clients worldwide" },
    { value: "1500+", label: "Completed digital projects" },
  ],
};

export const approachSteps = [
  {
    number: "01",
    title: "Understanding the problem",
    summary:
      "We listen, ask the right questions, and start with the people who use the product every day.",
    detail:
      "Before writing code or designing screens, we take time to understand your business goals, user workflows, and real constraints so we solve the right problem.",
    focus: "Discovery & Alignment",
  },
  {
    number: "02",
    title: "Planning the right solution",
    summary:
      "We shape the scope, priorities, and technical direction before we build.",
    detail:
      "Every technical decision is grounded in clarity—choosing dependable architecture and realistic milestones without unnecessary complexity.",
    focus: "Architecture & Roadmap",
  },
  {
    number: "03",
    title: "Designing meaningful experiences",
    summary:
      "Intuitive digital experiences designed around clarity, usability, and real-world needs.",
    detail:
      "We combine creative thinking and structured design systems to create interfaces that feel natural, approachable, and effortless to navigate.",
    focus: "UX & Visual Craft",
  },
  {
    number: "04",
    title: "Building dependable digital products",
    summary:
      "Our team turns the plan into useful, polished, and reliable software.",
    detail:
      "With clean engineering, thoughtful testing, and security reviews built into every release, we ship digital products ready for real-world use.",
    focus: "Engineering & Quality",
  },
  {
    number: "05",
    title: "Continuous improvement",
    summary:
      "We support your launch, learn from real use, and keep improving.",
    detail:
      "Launch is the start of the product lifecycle. We stay engaged to refine performance, adapt to feedback, and help your platform grow.",
    focus: "Support & Evolution",
  },
];

export const teamMembers = [
  {
    id: "tushil-mayani",
    initials: "01",
    name: "Mr. Tushil Mayani",
    role: "CEO & Co-Founder",
    discipline: "Leadership",
    bio: "By blending cutting-edge technology with human ingenuity, we create software solutions that empower businesses and individuals alike.",
    imageUrl: tushilImg,
    objectPosition: "50% 85%",
    isPlaceholder: false,
  },
  {
    id: "yash-mayani",
    initials: "02",
    name: "Mr. Yash Mayani",
    role: "CTO & Co-Founder",
    discipline: "Technology",
    bio: "Pushing the boundaries of innovation so every line of code and every solution we deliver drives meaningful, user-centric impact.",
    imageUrl: yashImg,
    objectPosition: "center 20%",
    isPlaceholder: false,
  },
  {
    id: "sahaj-maniya",
    initials: "03",
    name: "Sahaj Maniya",
    role: "HR Lead",
    discipline: "People & Ops",
    bio: "Values honesty, fair collaboration, and taking complete ownership to coordinate client requirements and empower our engineering teams.",
    imageUrl: sahajImg,
    objectPosition: "50% 85%",
    isPlaceholder: false,
  },
  {
    id: "purvi-pipaliya",
    initials: "04",
    name: "Purvi Pipaliya",
    role: "QA Lead",
    discipline: "Quality",
    bio: "Leads software quality engineering and structured testing practices so every release ships with reliability and confidence.",
    imageUrl: purviImg,
    objectPosition: "center center",
    isPlaceholder: false,
  },
  {
    id: "rutvik-vastarpara",
    initials: "05",
    name: "Rutvik Vastarpara",
    role: "MERN Lead",
    discipline: "Engineering",
    bio: "Architects scalable full-stack web platforms and modern JavaScript applications engineered for real-world performance.",
    imageUrl: rutvikImg,
    objectPosition: "center center",
    isPlaceholder: false,
  },
  {
    id: "hiren-rajani",
    initials: "06",
    name: "Hiren Rajani",
    role: "Sr. BDR - Service",
    discipline: "Client Growth",
    bio: "Guides global partners from initial discovery to clear engagement models and long-term digital transformation.",
    imageUrl: hirenImg,
    objectPosition: "center center",
    isPlaceholder: false,
  },
];

export const whyChooseItems = [
  {
    number: "01",
    title: "Transparency & Integrity",
    desc: "To be ethical, sincere, and open in all our transactions—trust is at the core of every partnership we build.",
  },
  {
    number: "02",
    title: "Passion for Excellence",
    desc: "We strive to contribute our best to our customers while inspiring our engineering and design teams to raise the bar.",
  },
  {
    number: "03",
    title: "Customer Sovereignty",
    desc: "We work closely alongside our clients to deliver dependable digital solutions with added value and measurable outcomes.",
  },
  {
    number: "04",
    title: "Continuous Learning",
    desc: "We continuously upgrade our engineering, cloud, and AI skills to adapt and lead across evolving technologies.",
  },
];

export const testimonials = [
  {
    id: "t-1",
    quote:
      "Firevy.Co created a platform our clients love. They were responsive, attentive, and provided a result-oriented approach with stellar execution.",
    author: "David Randjelovic",
    role: "Phuket, Thailand",
    projectTag: "Enterprise Platform",
    isPlaceholder: false,
  },
  {
    id: "t-2",
    quote:
      "Firevy.Co impressed us with the quality of their deliverables. They achieved our goals in unique ways and prioritized critical architecture needs.",
    author: "Smit Shah",
    role: "Parkland, Florida",
    projectTag: "Product Architecture",
    isPlaceholder: false,
  },
  {
    id: "t-3",
    quote:
      "The team's spirit is remarkable, and their engineers have been extremely cooperative at each step of the product development lifecycle.",
    author: "Hesham Abdelfattah",
    role: "London, United Kingdom",
    projectTag: "Product Engineering",
    isPlaceholder: false,
  },
  {
    id: "t-4",
    quote:
      "The team communicated effectively throughout the design and cloud delivery. They consistently delivered top-tier UX and reliable features.",
    author: "Derrick Surratt",
    role: "Arkansas, USA",
    projectTag: "Cloud & UX Delivery",
    isPlaceholder: false,
  },
  {
    id: "t-5",
    quote:
      "They are able to listen to customer requests and attend to urgent matters promptly. A reliable engineering partner for our long-term growth.",
    author: "Hamidah Nalwoga",
    role: "Massachusetts, USA",
    projectTag: "Long-Term Partnership",
    isPlaceholder: false,
  },
];

export const aboutCtaContent = {
  eyebrow: "Do you like what you see?",
  titleLines: ["Let’s build", "what’s next"],
  primaryAction: { label: "Start a project", to: "/contact" },
  secondaryAction: { label: "Explore our work", to: "/portfolio" },
};

export const aboutSubNav = [
  { label: "About Firevy.Co", slug: "about-firevy", to: "/company/about-firevy" },
  { label: "CEO Message", slug: "ceo-message", to: "/company/ceo-message" },
  { label: "Our Team", slug: "our-team", to: "/company/our-team" },
  {
    label: "Events & Activities",
    slug: "events-activities",
    to: "/company/events-activities",
  },
  { label: "Brochure", slug: "brochure", to: "/company/brochure" },
];

export const ceoMessageData = {
  eyebrow: "Leadership insight",
  title: "Message From Our CEO",
  subtitle:
    "In this message, our CEO shares insights on our mission, vision, and commitment to innovation as we grow together with our partners.",
  ceo: {
    name: "Mr. Tushil Mayani",
    role: "CEO & Co-Founder",
    image: tushilImg,
    objectPosition: "50% 85%",
    quote:
      "True leadership is not about holding power but igniting potential—in yourself, in your team, and in the world. Dream boldly, act fearlessly, and leave a legacy that inspires transformation.",
    paragraphs: [
      "Welcome to Firevy.Co—a hub where ingenuity meets ambition. As the CEO, I firmly believe that leadership transcends the act of managing. It is about inspiring every individual within the organization to dream, innovate, and achieve greatness.",
      "At Firevy.Co, we are not mere participants in the ever-evolving tech landscape; we are architects of change. Our mission is to harness the transformative power of technology, crafting solutions that empower businesses, enrich lives, and shape the future.",
      "This company is more than a business—it is a beacon of possibility. Our team, fueled by curiosity and resilience, dares to envision a world where ideas are not limited by boundaries but ignited by boldness. Each challenge we face becomes an opportunity to grow, innovate, and lead.",
      "Nothing is impossible when you dare to dream, believe in your vision, and act with unwavering conviction. Together, we are not just building software—we are creating a legacy of innovation and impact.",
    ],
  },
  cto: {
    name: "Mr. Yash Mayani",
    role: "CTO & Co-Founder",
    image: yashImg,
    objectPosition: "center 20%",
    heading: "CTO Perspective",
    message:
      "At Firevy.Co, technology is not just a means to an end—it's the essence of our identity and the foundation of our future. Our approach is simple yet profound: embrace challenges as opportunities and ideas as catalysts for change, crafting success stories from startups to Fortune 500 stalwarts.",
  },
  tenets: [
    {
      number: "01",
      title: "Integrity",
      desc: "Honest, transparent communication and ethical engineering decisions across every partnership.",
    },
    {
      number: "02",
      title: "Excellence",
      desc: "High-standard architecture, thoughtful testing, and zero-compromise product craft.",
    },
    {
      number: "03",
      title: "Innovation",
      desc: "Continuously exploring cloud, modern web, mobile, and applied AI to solve real problems.",
    },
    {
      number: "04",
      title: "Leadership",
      desc: "Empowering teams to take ownership, mentor one another, and build lasting impact.",
    },
  ],
};

export const ourTeamPageData = {
  eyebrow: "Our team",
  title: "Teamwork is the only way we work.",
  subtitle:
    "Meet the co-founders, engineering leads, QA specialists, and client partners cultivating practical digital excellence at Firevy.Co.",
  firevianQuote: {
    heading: "What our Firevian says",
    name: "Sahaj Maniya",
    role: "HR Lead & Project Manager",
    avatar: sahajImg,
    objectPosition: "50% 85%",
    quote:
      "I am proud to be working for a company like Firevy.Co that values honesty and a fair attitude to all. In Firevy.Co, we get the freedom to think out-of-the-box and take complete ownership of the work we do, with continuous opportunities to learn and grow.",
  },
  learningCulture: {
    heading: "Learning & Growth",
    image: cultureImg,
    paragraphs: [
      "Learning and growth go hand-in-hand at Firevy.Co. We offer hands-on mentorship and continuous skill development across Business Strategy, Design Thinking, and Engineering.",
      "Across all levels of our organization, we nurture a culture of trust, open dialogue, and mutual mentoring so every team member can do their best work.",
    ],
  },
};

export const eventsActivitiesData = {
  eyebrow: "Events & activities",
  title: "Life & Culture @ Firevy.Co",
  subtitle:
    "At Firevy.Co, celebrating milestones, engineering curiosity, and team camaraderie is just as important as shipping great software.",
  highlights: [
    {
      number: "01",
      title: "Annual Tech Summits & Hackathons",
      desc: "Our engineering teams collaborate in internal hackathons to prototype AI-driven solutions, explore emerging stacks, and solve architectural puzzles.",
    },
    {
      number: "02",
      title: "Knowledge Sharing & Mentorship",
      desc: "Regular design critiques, engineering deep-dives, and cross-functional workshops that keep teams learning together.",
    },
    {
      number: "03",
      title: "Team Celebrations & Outings",
      desc: "From project launch milestones and festive gatherings to casual team days that keep work enjoyable and human.",
    },
    {
      number: "04",
      title: "Community & CSR Initiatives",
      desc: "Giving back through code mentoring, open-source contributions, and supporting local technology education.",
    },
  ],
  gallery: [
    {
      id: "ev-1",
      title: "Firevy.Co Studio Team",
      category: "Team",
      caption: "Collaborative engineering & product delivery squads",
      image: teamImg,
    },
    {
      id: "ev-2",
      title: "Culture & Celebrations",
      category: "Culture",
      caption: "Celebrating milestones together @ Firevy.Co",
      image: cultureImg,
    },
    {
      id: "ev-3",
      title: "Design & Collaboration",
      category: "People",
      caption: "Product designers and builders shaping experiences",
      image: kreniImg,
    },
    {
      id: "ev-4",
      title: "Engineering Spotlight",
      category: "People",
      caption: "Focused craft across web, mobile, and QA",
      image: aarchiImg,
    },
    {
      id: "ev-5",
      title: "Creative Thinking",
      category: "People",
      caption: "Team members driving clarity and execution",
      image: selviImg,
    },
    {
      id: "ev-6",
      title: "People & Operations",
      category: "Culture",
      caption: "Nurturing an open, supportive workplace",
      image: sahajImg,
    },
  ],
};

export const brochureData = {
  eyebrow: "Corporate overview",
  title: "Let’s create something big together.",
  subtitle:
    "Explore Firevy.Co’s capabilities, engineering standards, and global delivery track record—ready to share with your leadership or procurement team.",
  overviewHeading: "Firevy.Co At A Glance",
  overviewDescription:
    "Established in 2002 with ISO 27001:2013 certification, Firevy.Co delivers custom software, mobile apps, cloud platforms, and enterprise AI solutions for startups, digital agencies, ISVs, and global enterprises—backed by 23+ years of experience, 2800+ satisfied clients across 30+ countries, and 1500+ completed projects.",
  cards: [
    {
      number: "01",
      tag: "Services",
      title: "End-to-End Capabilities",
      desc: "Product & UX Design, Custom Software, Web & Mobile Apps, Cloud & DevOps, AI & Automation, and Ongoing Support.",
      points: [
        "Dedicated agile squads & flexible engagement",
        "Modern React, Node.js, Mobile & Cloud stacks",
        "Applied AI copilots & workflow automation",
      ],
    },
    {
      number: "02",
      tag: "Company Overview",
      title: "ISO 27001:2013 & Heritage",
      desc: "Over two decades of dependable technology delivery with strict security, quality engineering, and transparent communication.",
      points: [
        "Established in 2002 — 23+ years experience",
        "2800+ satisfied clients in 30+ countries",
        "1500+ digital products & systems delivered",
      ],
    },
    {
      number: "03",
      tag: "Digital Brochure",
      title: "Firevy.Co Profile Sheet",
      desc: "Save or print a clean summary of our capabilities, or request a tailored capability deck for your upcoming initiative.",
      points: [
        "Enterprise, SaaS, Healthcare, FinTech & Retail",
        "Clutch & global partner recognition",
        "Direct consultation via contact@firevy.co",
      ],
    },
  ],
};

