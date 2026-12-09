export const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Process", to: "/process" },
];

export const headerNavigation = [
  {
    name: "Services",
    basePath: "/services",
    items: [
      ["Product & UX Design", "/services/product-ux-design"],
      ["UI & Design Systems", "/services/ui-design-systems"],
      ["Brand Identity", "/services/brand-identity"],
      ["Custom Software", "/services/custom-software"],
      ["Cloud & DevOps", "/services/cloud-devops"],
      ["Ongoing Support", "/services/ongoing-support"],
    ],
  },
  {
    name: "Portfolio",
    basePath: "/portfolio",
    items: [
      ["All Projects", "/portfolio"],
      ["Web Development", "/portfolio/web-development"],
      ["Mobile Applications", "/portfolio/mobile-applications"],
      ["Enterprise Software", "/portfolio/enterprise-software"],
      ["AI & Data", "/portfolio/ai-data"],
      ["Cloud Solutions", "/portfolio/cloud-solutions"],
      ["E-commerce", "/portfolio/e-commerce"],
    ],
  },
  {
    name: "Resources",
    basePath: "/resources",
    items: [
      ["Insights", "/resources/insights"],
      ["Blog", "/resources/blog"],
      ["Technology Guides", "/resources/technology-guides"],
      ["FAQs", "/resources/faqs"],
    ],
  },
  {
    name: "Company",
    basePath: "/about",
    items: [
      ["Our Story", "/about"],
      ["Our Team", "/company/team"],
      ["Careers", "/company/careers"],
      ["Testimonials", "/company/testimonials"],
    ],
  },
];

export const aboutNavigation = {
  name: "About Us",
  basePath: "/about",
  alignRight: true,
  items: [
    ["About Firevy.Co", "/company/about-firevy"],
    ["CEO Message", "/company/ceo-message"],
    ["Our Team", "/company/our-team"],
    ["Events & Activities", "/company/events-activities"],
    ["Brochure", "/company/brochure"],
  ],
};
