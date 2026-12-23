export interface SocialLink {
  label: string;
  url: string;
  handle: string;
}

export interface Discipline {
  index: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  shortDesc: string;
  summary: string;
  overview: string;
  deliverables: string[];
  included: string[];
  process: { step: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
}

export type ProjectArchetype =
  | "retail"
  | "creative"
  | "enterprise"
  | "editorial"
  | "industrial"
  | "healthcare";

export type ProjectRegion = "UAE" | "India" | "Australia";

export interface ProjectItem {
  id: string;
  index: string;
  featured: boolean;
  archetype: ProjectArchetype;
  title: string;
  shortCategory: "Shopify" | "Development" | "UI/UX & Dev" | "Design";
  category: string;
  region: ProjectRegion;
  accent: string;
  surfaceTint: string;
  domain: string;
  kicker: string;
  summary: string;
  description: string;
  roleNote: string;
  tags: string[];
  liveUrl: string;
  /** Orbital coordinates inside Scene 06 (normalized cosmic cluster positions) */
  orbitAngle: number;
  orbitRadius: number;
  orbitElevation: number;
}

export interface ExperienceItem {
  id: string;
  index: string;
  period: string;
  role: string;
  company: string;
  details: string;
  worldPalette: {
    core: string;
    atmosphere: string;
    ring: string;
    radius: number;
  };
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  details: string;
}

export interface TestimonialItem {
  index: string;
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  category: "General" | "Web & Process" | "Shopify" | "WordPress & Care" | "UI/UX & Responsive";
  question: string;
  answer: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://dheeraj-the-developer.vercel.app";

export const PROFILE = {
  name: "Dheeraj Kumar",
  shortName: "DHEERAJ",
  initials: "DK.",
  role: "Web Developer & UI/UX Designer",
  ecosystemLabel: "DEVELOPER ECOSYSTEM",
  heroHeadline: "From a single point to infinite possibilities.",
  heroSupporting:
    "I build digital experiences by turning ideas into systems, systems into products, and possibilities into reality.",
  aboutHeadline: "Turning complex business ideas into clear, dependable websites.",
  aboutLead:
    "I'm Dheeraj Kumar — a Bangalore-based Web Developer & UI/UX Designer turning complex business ideas into clear, dependable websites.",
  aboutParagraphs: [
    "Holding a Bachelor of Science in UX Design & Development, I bridge visual hierarchy with practical front-end, Shopify, and CMS engineering so websites feel intentional and load reliably on every device.",
    "Over 5 years across companies and agency teams (Bova Technologies, Shopamarketing, Buzzzcraft, Brandshark) and freelance collaborations, I've delivered 100+ live websites for real estate, healthcare, retail, e-commerce, and corporate clients in India, Australia, and the UAE.",
    "My focus stays consistent across every build: structured layout systems, responsive precision, clean handoff, and thoughtful interactive details that serve the user rather than distract.",
  ],
  philosophy:
    "Clarity in structure, intention in every pixel, reliability in production.",
  location: "Bengaluru, Karnataka, India",
  shortLocation: "Bengaluru, India",
  coordinates: "12.9126° N · 77.6278° E",
  dob: "28 November 1998 · India",
  education: "BSc UX Design & Development",
  yearsExperience: "5+ Years",
  websitesLive: "100+",
  markets: "India, Australia & UAE",
  email: "dheerajmsd2404@gmail.com",
  phone: "+91 8074 887 687",
  phoneHref: "tel:+918074887687",
  availability:
    "Available for freelance web development, Shopify stores, and UI/UX collaborations.",
  availabilityShort: "Available for select projects",
  mapUrl: "https://maps.app.goo.gl/f84uevp2HYFhYZpP6",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=12.9126202,77.6278046&t=m&z=17&output=embed&iwloc=near",
  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/dheerajmsd/",
      handle: "/in/dheerajmsd",
    },
    {
      label: "Instagram",
      url: "https://instagram.com/dheeraj_klaus/",
      handle: "@dheeraj_klaus",
    },
    {
      label: "Facebook",
      url: "https://facebook.com/dheeraj2811/",
      handle: "/dheeraj2811",
    },
  ] as SocialLink[],
};

export const DISCIPLINES: Discipline[] = [
  {
    index: "01",
    title: "UI/UX & Visual Systems",
    summary:
      "Information architecture, wireframes, and visual hierarchy designed before code.",
    tools: ["UI/UX Design", "Adobe XD", "Adobe Photoshop", "Responsive Grids"],
  },
  {
    index: "02",
    title: "Shopify & CMS Development",
    summary:
      "Shopify storefronts, custom themes, and intuitive content editing so teams can run their own sites.",
    tools: ["Shopify", "WordPress", "On-Page SEO", "CMS Handoff"],
  },
  {
    index: "03",
    title: "Frontend Engineering",
    summary:
      "Semantic markup, fluid typography, interactive UI components, and cross-device QA.",
    tools: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
];

export const UNIFIED_PROCESS = [
  {
    step: "01",
    title: "Understand the problem",
    source: "UI/UX & Discovery",
    detail:
      "Define your audience, goals, deadlines, and the primary actions visitors should take before any work begins.",
  },
  {
    step: "02",
    title: "Research and plan",
    source: "Web & Shopify",
    detail:
      "Review products, markets, content readiness, and scope so collections, pages, and workflows sit on a clear plan.",
  },
  {
    step: "03",
    title: "Design the experience",
    source: "UI/UX Design",
    detail:
      "Map user flows, wireframes, visual hierarchy, and clickable Adobe XD prototypes for review before code.",
  },
  {
    step: "04",
    title: "Architect the solution",
    source: "Responsive & CMS",
    detail:
      "Structure mobile-first layouts, clean semantic markup, reusable sections, and intuitive content editing models.",
  },
  {
    step: "05",
    title: "Develop the system",
    source: "Frontend, Shopify & WordPress",
    detail:
      "Build the custom site, Shopify theme, or WordPress CMS with forms, languages, currencies, and integrations.",
  },
  {
    step: "06",
    title: "Test and optimize",
    source: "QA & Performance",
    detail:
      "Test real shopping and enquiry journeys across phones, tablets, desktops, and browsers alongside speed and security checks.",
  },
  {
    step: "07",
    title: "Launch and improve",
    source: "Website Management",
    detail:
      "Take the site live, verify production reliability, hand over CMS guidance, and provide ongoing updates, backups, and monitoring.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "oud-alfaisal",
    index: "01",
    featured: true,
    archetype: "retail",
    title: "Oud Alfaisal",
    shortCategory: "Shopify",
    category: "Shopify Development",
    region: "UAE",
    accent: "#E5B96D",
    surfaceTint: "#161108",
    domain: "oudalfaisalll.com",
    kicker: "Oud & Fragrance E-commerce",
    summary:
      "Bilingual Shopify storefront for an oud and fragrance house, with multi-currency checkout and a rich product catalogue.",
    description:
      "Built the Oud Alfaisal Shopify store with English and Arabic versions, AED, QAR, SAR and USD pricing, and clearly organised collections for oud, perfumes, bakhoor, home fragrances, and gifting.",
    roleNote: "Shopify storefront development, bilingual structure, multi-currency configuration, and collection architecture.",
    tags: ["Shopify", "E-commerce", "Multi-Language"],
    liveUrl: "https://oudalfaisalll.com/",
    orbitAngle: 0.2,
    orbitRadius: 4.1,
    orbitElevation: 0.6,
  },
  {
    id: "house-of-favola",
    index: "02",
    featured: true,
    archetype: "creative",
    title: "House of Favola",
    shortCategory: "Shopify",
    category: "Shopify Development",
    region: "UAE",
    accent: "#D8A7A0",
    surfaceTint: "#191114",
    domain: "houseofavola.com",
    kicker: "Perfumery & Brand Storytelling",
    summary:
      "Story-led Shopify experience for a perfume house, pairing editorial brand pages with a smooth shopping flow.",
    description:
      "Developed the House of Favola Shopify site around its brand narrative, with dedicated pages for the perfumery, discovery sets, and upcoming collections alongside a streamlined cart experience.",
    roleNote: "Shopify development focused on brand storytelling pages, discovery sets, and streamlined cart UX.",
    tags: ["Shopify", "E-commerce", "Brand Storytelling"],
    liveUrl: "https://houseofavola.com/",
    orbitAngle: 0.72,
    orbitRadius: 3.4,
    orbitElevation: -0.5,
  },
  {
    id: "fifth-designs",
    index: "03",
    featured: true,
    archetype: "enterprise",
    title: "Fifth Designs",
    shortCategory: "Development",
    category: "Website Design & Development",
    region: "UAE",
    accent: "#B7A6F5",
    surfaceTint: "#110E1F",
    domain: "fifthdesigns.com/ae",
    kicker: "Creative & Technology Agency",
    summary:
      "Agency website for Fifth Designs' UAE presence, presenting services, featured case studies, and client enquiry paths.",
    description:
      "Worked on the Fifth Designs UAE website, structuring its services, portfolio case studies, and contact flow into a clear, responsive experience for prospective clients.",
    roleNote: "Website design and responsive front-end development across service architecture and case-study flows.",
    tags: ["Web Development", "Agency", "Responsive"],
    liveUrl: "https://fifthdesigns.com/ae/",
    orbitAngle: 1.24,
    orbitRadius: 4.5,
    orbitElevation: 0.85,
  },
  {
    id: "sbl-corp",
    index: "04",
    featured: true,
    archetype: "enterprise",
    title: "SBL Corp",
    shortCategory: "UI/UX & Dev",
    category: "UI UX Design & Website Development",
    region: "India",
    accent: "#63D9E8",
    surfaceTint: "#0B1624",
    domain: "sblcorp.com",
    kicker: "Enterprise Digital Presence",
    summary:
      "End-to-end UI/UX architecture and corporate website built for clarity, enterprise credibility, and cross-device reach.",
    description:
      "Designed the complete visual structure and production website for SBL Corp, balancing clear corporate storytelling with an intuitive navigation flow across service divisions and inquiry touchpoints.",
    roleNote: "End-to-end UI/UX visual architecture and responsive production website development.",
    tags: ["UI/UX Design", "Website Development", "Responsive"],
    liveUrl: "https://sblcorp.com/",
    orbitAngle: 1.76,
    orbitRadius: 3.7,
    orbitElevation: -0.75,
  },
  {
    id: "the-estates",
    index: "05",
    featured: true,
    archetype: "editorial",
    title: "The Estates",
    shortCategory: "Development",
    category: "Website Development",
    region: "India",
    accent: "#D9913B",
    surfaceTint: "#17110B",
    domain: "theestates.in",
    kicker: "Luxury Real Estate Showcase",
    summary:
      "Custom real estate website crafted for architectural property presentation and qualified buyer inquiries.",
    description:
      "Created a structured, visually driven web experience for The Estates highlighting property listings, architectural atmosphere, and direct consultation forms.",
    roleNote: "WordPress and Elementor build for architectural presentation and buyer consultation workflows.",
    tags: ["WordPress", "Elementor", "Web Design"],
    liveUrl: "https://theestates.in/",
    orbitAngle: 2.28,
    orbitRadius: 4.3,
    orbitElevation: 0.4,
  },
  {
    id: "maharshi",
    index: "06",
    featured: true,
    archetype: "industrial",
    title: "Maharshi",
    shortCategory: "Development",
    category: "Website Development",
    region: "India",
    accent: "#54C6A8",
    surfaceTint: "#0B1615",
    domain: "maharshi.com",
    kicker: "Industrial Systems & Brand",
    summary:
      "Responsive corporate platform structured for industrial product discovery and consistent global brand presentation.",
    description:
      "Developed and launched the Maharshi corporate web presence with clear information architecture, clean typography, and reliable mobile performance.",
    roleNote: "Front-end development, information architecture, typography hierarchy, and mobile performance.",
    tags: ["Website Development", "HTML / CSS", "Responsive"],
    liveUrl: "https://maharshi.com/",
    orbitAngle: 2.8,
    orbitRadius: 3.8,
    orbitElevation: -0.35,
  },
  {
    id: "firststage",
    index: "07",
    featured: true,
    archetype: "creative",
    title: "Firststage",
    shortCategory: "UI/UX & Dev",
    category: "UI UX Design & Website Development",
    region: "India",
    accent: "#E59866",
    surfaceTint: "#1A100D",
    domain: "firststage.in",
    kicker: "Modern Brand & Web Build",
    summary:
      "Modern UI/UX design and full website build giving Firststage an expressive, conversion-ready digital presence.",
    description:
      "Combined UX planning and front-end engineering to deliver an engaging, responsive web experience tailored to Firststage's audience.",
    roleNote: "UX planning, interface design, and JavaScript-powered responsive front-end engineering.",
    tags: ["UI/UX Design", "Web Development", "JavaScript"],
    liveUrl: "https://firststage.in/",
    orbitAngle: 3.32,
    orbitRadius: 4.4,
    orbitElevation: 0.72,
  },
  {
    id: "rs-dental-group",
    index: "08",
    featured: false,
    archetype: "healthcare",
    title: "RS Dental Group",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#5AA9E6",
    surfaceTint: "#0B1522",
    domain: "rsdentalgroup.com.au",
    kicker: "Clinical & Patient Care",
    summary:
      "Patient-centered website for RS Dental Group in Australia with clear service and booking pathways.",
    description:
      "Designed a welcoming, accessible dental practice website making treatments, clinic details, and appointment inquiries effortless for patients.",
    roleNote: "WordPress website design and build focused on accessible patient booking pathways.",
    tags: ["WordPress", "Healthcare", "Web Design"],
    liveUrl: "https://rsdentalgroup.com.au/",
    orbitAngle: 3.84,
    orbitRadius: 3.6,
    orbitElevation: -0.6,
  },
  {
    id: "rolys-mobiles",
    index: "09",
    featured: false,
    archetype: "retail",
    title: "Roly's Mobiles",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#D97575",
    surfaceTint: "#1C1013",
    domain: "rolysmobiles.com.au",
    kicker: "Retail & Device Service",
    summary:
      "Conversion-oriented retail & mobile service website built for quick local browsing.",
    description:
      "Crafted a sharp, easy-to-navigate retail website highlighting devices, repair offerings, and store contact details.",
    roleNote: "WordPress & Elementor retail build structured for quick mobile browsing and store contact.",
    tags: ["WordPress", "Retail", "Elementor"],
    liveUrl: "https://rolysmobiles.com.au/",
    orbitAngle: 4.36,
    orbitRadius: 4.2,
    orbitElevation: 0.35,
  },
  {
    id: "1-heart-care",
    index: "10",
    featured: false,
    archetype: "healthcare",
    title: "1 Heart Care Services",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#CE6F92",
    surfaceTint: "#180F16",
    domain: "1heartcare.com.au",
    kicker: "Disability & Community Care",
    summary:
      "Compassionate care services website focused on trust, readability, and accessible contact.",
    description:
      "Structured a warm, readable website helping families and clients explore support services and reach care coordinators.",
    roleNote: "WordPress build prioritizing readability, accessibility, and clear family enquiry journeys.",
    tags: ["WordPress", "Accessibility", "Web Design"],
    liveUrl: "https://1heartcare.com.au/",
    orbitAngle: 4.88,
    orbitRadius: 3.9,
    orbitElevation: -0.45,
  },
  {
    id: "beginnings-early-learners",
    index: "11",
    featured: false,
    archetype: "editorial",
    title: "Beginnings Early Learners",
    shortCategory: "Design",
    category: "Website Design",
    region: "Australia",
    accent: "#E5B96D",
    surfaceTint: "#17130B",
    domain: "beginningsearlylearners.com.au",
    kicker: "Early Childhood Education",
    summary:
      "Warm, parent-friendly website design showcasing early learning programs and enrollment tours.",
    description:
      "Created an inviting layout highlighting curriculum, learning spaces, and straightforward enrollment inquiries for parents.",
    roleNote: "Website design, UI/UX structure, and responsive presentation for parent enrollment flows.",
    tags: ["Website Design", "UI/UX", "Responsive"],
    liveUrl: "https://beginningsearlylearners.com.au/",
    orbitAngle: 5.4,
    orbitRadius: 4.5,
    orbitElevation: 0.55,
  },
  {
    id: "complete-care-support",
    index: "12",
    featured: false,
    archetype: "industrial",
    title: "Complete Care Support Services",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    accent: "#4EC4B8",
    surfaceTint: "#0B1618",
    domain: "completecaresupportservices.au",
    kicker: "Support Services Platform",
    summary:
      "Dedicated support services web platform built for clarity, accessibility, and fast mobile navigation.",
    description:
      "Developed a clean, responsive service website enabling visitors to review support options and contact the team smoothly.",
    roleNote: "Responsive website development optimized for accessibility and fast mobile navigation.",
    tags: ["Website Development", "Responsive", "Accessibility"],
    liveUrl: "https://completecaresupportservices.au/",
    orbitAngle: 5.92,
    orbitRadius: 3.7,
    orbitElevation: -0.3,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "bova-technologies",
    index: "01",
    period: "2026 – Present",
    role: "Web Developer",
    company: "Bova Technologies (KlipIt)",
    details:
      "Building and shipping web experiences for KlipIt, with a focus on clean, responsive interfaces and reliable performance.",
    worldPalette: {
      core: "#233F78",
      atmosphere: "#63D9E8",
      ring: "#8EB8E5",
      radius: 1.05,
    },
  },
  {
    id: "shopamarketing",
    index: "02",
    period: "2023 – 2025",
    role: "WordPress Developer",
    company: "Shopamarketing",
    details:
      "Built and maintained conversion-focused WordPress websites, custom Elementor layouts, and responsive client experiences.",
    worldPalette: {
      core: "#46356F",
      atmosphere: "#9D84D4",
      ring: "#E5B96D",
      radius: 0.92,
    },
  },
  {
    id: "buzzzcraft",
    index: "03",
    period: "2022 – 2023",
    role: "Web Developer",
    company: "Buzzzcraft",
    details:
      "Designed and developed user-friendly, visually engaging brand platforms aligned with client business goals.",
    worldPalette: {
      core: "#1F4258",
      atmosphere: "#56B7C9",
      ring: "#7CA9C9",
      radius: 0.8,
    },
  },
  {
    id: "brandshark",
    index: "04",
    period: "2021 – 2022",
    role: "Web Developer",
    company: "Brandshark",
    details:
      "Delivered front-end web interfaces, UI/UX enhancements, and responsive layouts across client projects.",
    worldPalette: {
      core: "#5A3C22",
      atmosphere: "#E5B96D",
      ring: "#B8C2D4",
      radius: 0.72,
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "Degree",
    degree: "Bachelor of Science (BSc UX Design & Development)",
    institution: "University Education",
    details:
      "Formal foundation in user experience design, visual systems, interface prototyping, and web engineering.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    index: "01",
    id: "ashok-s",
    author: "Ashok S",
    role: "WordPress Designer",
    company: "Shopamarketing",
    quote:
      "Working alongside Dheeraj has been an absolute pleasure. His dedication and work ethic are truly commendable. Not only is Dheeraj a hard worker, but his creativity shines through in every task he undertakes—swiftly grasping new concepts and elevating our collective work.",
  },
  {
    index: "02",
    id: "chaital-shah",
    author: "Chaital Shah",
    role: "CEO",
    company: "Buzzzcraft",
    quote:
      "Working with Dheeraj was a game-changer for our online presence. His expertise and creativity transformed our website into a user-friendly, visually stunning platform that perfectly aligns with our brand. Exceptional work and timely delivery.",
  },
  {
    index: "03",
    id: "bhargav",
    author: "Bhargav",
    role: "Designer",
    company: "ABC Tech Solutions",
    quote:
      "Dheeraj surpassed our expectations in web development. His attention to detail, problem-solving skills, and commitment to excellence resulted in a sleek, responsive website that truly represents the quality of our products.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc: "Flows, wireframes, prototypes",
    summary:
      "User-centered wireframes, interface systems, and visual prototypes crafted to guide visitors effortlessly.",
    overview:
      "Good websites begin with clear information architecture before a single line of code is written. I design structured user flows, wireframes, and clickable Adobe XD prototypes so your website guides visitors naturally toward action.",
    deliverables: ["User Flows", "Wireframes", "Adobe XD Prototypes", "Visual Hierarchy"],
    included: [
      "Audience goals and primary user journey mapping",
      "Information architecture and low-fidelity wireframes",
      "High-fidelity visual systems and responsive grid design",
      "Interactive Adobe XD prototypes for stakeholder review",
      "Design-to-development consistency without handoff friction",
      "Accessibility-conscious typography and contrast decisions",
    ],
    process: [
      {
        step: "01",
        title: "Understand",
        detail: "We define your audience, goals and the main actions visitors should take.",
      },
      {
        step: "02",
        title: "Structure",
        detail: "I map user flows and create wireframes to agree on layout before visual design.",
      },
      {
        step: "03",
        title: "Design",
        detail: "I design the interface and build a prototype you can click through and review.",
      },
      {
        step: "04",
        title: "Refine & hand off",
        detail: "I refine based on your feedback and prepare the design for development.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between UI and UX design?",
        answer:
          "UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together.",
      },
      {
        question: "Will I get a prototype before development starts?",
        answer:
          "Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.",
      },
      {
        question: "Can the same person design and develop my website?",
        answer:
          "Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems.",
      },
    ],
    metaTitle: "UI/UX Design Services in Bangalore | Dheeraj Kumar",
    metaDescription:
      "User-centred UI/UX design in Bengaluru: user flows, wireframes and Adobe XD prototypes that guide visitors to take action on your website.",
  },
  {
    index: "02",
    id: "web-development",
    title: "Web Development",
    shortDesc: "Custom sites and web apps",
    summary:
      "Custom websites and web apps for businesses — corporate sites, landing pages, and CMS-driven platforms — engineered for speed, reliability, and clean maintainability.",
    overview:
      "Whether you are launching a corporate platform, campaign landing page, or bespoke business website, I build semantic, responsive, SEO-ready front-end systems that load cleanly and stay maintainable after launch.",
    deliverables: ["HTML5 / CSS3 / JS", "Interactive Components", "Form Workflows", "Clean Architecture"],
    included: [
      "Semantic HTML5, modern CSS3, and clean JavaScript engineering",
      "Interactive UI components and accessible navigation systems",
      "Validated enquiry forms and client contact workflows",
      "Mobile-first responsive layouts across phones, tablets, and desktops",
      "On-page SEO structure, meta tags, and clean URLs",
      "Cross-browser QA and production launch verification",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail: "We talk through your goals, audience, content and deadlines so the scope is clear before any work starts.",
      },
      {
        step: "02",
        title: "Plan & design",
        detail: "I map the structure and key pages, then agree the look and feel before development begins.",
      },
      {
        step: "03",
        title: "Build & test",
        detail: "I build the site, connect forms and integrations, and test on real devices and browsers.",
      },
      {
        step: "04",
        title: "Launch & support",
        detail: "I take the site live, check everything in production and stay available for changes after launch.",
      },
    ],
    faqs: [
      {
        question: "How long does a website take to build?",
        answer:
          "It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer. I confirm a timeline once I understand your requirements.",
      },
      {
        question: "Will my website be SEO friendly?",
        answer:
          "Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site.",
      },
      {
        question: "Do you work with clients outside India?",
        answer:
          "Yes. I have delivered websites for clients in India, Australia and the UAE and work remotely across time zones.",
      },
      {
        question: "Can I update the website myself after launch?",
        answer:
          "Where it makes sense, I set up an easy content workflow and hand the site over with guidance so you can make routine updates yourself.",
      },
    ],
    metaTitle: "Web Development Services in Bangalore | Dheeraj Kumar",
    metaDescription:
      "Custom website and web app development in Bengaluru: fast, responsive, SEO-ready builds for businesses in India, Australia and the UAE.",
  },
  {
    index: "03",
    id: "shopify-development",
    title: "Shopify Development",
    shortDesc: "Stores and custom themes",
    summary:
      "End-to-end Shopify stores and custom themes — from design to launch — built to showcase products and convert visitors into customers.",
    overview:
      "From brand-led fragrance storefronts to multi-language, multi-currency international catalogues, I design and develop Shopify stores engineered for clear merchandising and effortless mobile checkout.",
    deliverables: [
      "Custom Theme Development",
      "Product & Collection Pages",
      "Multi-Language & Multi-Currency",
      "Store Setup & Launch",
    ],
    included: [
      "Custom Shopify theme builds matched to approved designs",
      "Structured product, collection, and navigation merchandising",
      "Multi-language setups including English and Arabic storefronts",
      "Multi-currency pricing support (such as AED, QAR, SAR, USD)",
      "Streamlined cart and mobile shopping flow optimization",
      "Store setup, QA across devices, and guided launch",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail: "We cover your products, brand, markets and how you want customers to shop, so the store is planned around real needs.",
      },
      {
        step: "02",
        title: "Design & structure",
        detail: "I plan collections, navigation and page layouts, or follow your approved design files.",
      },
      {
        step: "03",
        title: "Build the store",
        detail: "I develop the theme, set up products and collections, and configure languages, currencies and key store settings with your business details.",
      },
      {
        step: "04",
        title: "Test & launch",
        detail: "I test the full shopping journey on mobile and desktop, then take the store live.",
      },
    ],
    faqs: [
      {
        question: "Can you build a Shopify theme from my design?",
        answer:
          "Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.",
      },
      {
        question: "Do you support Arabic and multiple currencies?",
        answer:
          "Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.",
      },
      {
        question: "Do you set up products and collections?",
        answer:
          "Yes. I can structure collections and navigation and set up the store so it is ready for you to manage day to day.",
      },
      {
        question: "Can you work with an existing Shopify store?",
        answer:
          "Yes. I can improve or extend an existing store, such as new pages, layout changes or theme customisation.",
      },
    ],
    metaTitle: "Shopify Developer in Bangalore | Store & Theme Development",
    metaDescription:
      "Shopify developer in Bengaluru building custom stores and themes with multi-language and multi-currency support, from design to launch.",
  },
  {
    index: "04",
    id: "responsive-design",
    title: "Responsive Design",
    shortDesc: "Mobile-first layouts",
    summary:
      "Fluid, mobile-first layouts tested across desktops, tablets, and smartphones for seamless usability.",
    overview:
      "Your website should feel deliberate on a small phone screen as well as a wide studio monitor. I craft mobile-first layouts with fluid typography, touch-friendly navigation, and rigorous cross-device QA.",
    deliverables: ["Fluid Typography", "Mobile Navigation", "Touch Ergonomics", "Cross-Device QA"],
    included: [
      "Mobile-first breakpoint architecture and fluid grid systems",
      "Readable fluid typography scales across viewports",
      "Ergonomic mobile menus and touch-friendly controls",
      "Fixing existing tablet and smartphone layout breaks",
      "Image responsiveness and viewport asset pacing",
      "Real-screen verification across common browsers and devices",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail: "We talk through your goals, audience, content and deadlines so the scope is clear before any work starts.",
      },
      {
        step: "02",
        title: "Plan & design",
        detail: "I map the structure and key pages, then agree the look and feel before development begins.",
      },
      {
        step: "03",
        title: "Build & test",
        detail: "I build the site, connect forms and integrations, and test on real devices and browsers.",
      },
      {
        step: "04",
        title: "Launch & support",
        detail: "I take the site live, check everything in production and stay available for changes after launch.",
      },
    ],
    faqs: [
      {
        question: "Can you make my existing website mobile friendly?",
        answer:
          "Yes. I can review your current site and fix layout, navigation and usability problems on phones and tablets.",
      },
      {
        question: "What does mobile-first mean?",
        answer:
          "It means designing for the smallest screens first and enhancing the layout for larger ones, which keeps mobile experiences fast and focused.",
      },
      {
        question: "Do you test on real devices?",
        answer:
          "Yes. I check layouts across common screen sizes and browsers before launch.",
      },
    ],
    metaTitle: "Responsive Web Design Services | Dheeraj Kumar, Bangalore",
    metaDescription:
      "Mobile-first responsive web design from Bengaluru: fluid layouts tested across desktops, tablets and smartphones for smooth usability.",
  },
  {
    index: "05",
    id: "cms-development",
    title: "CMS Development",
    shortDesc: "WordPress and CMS builds",
    summary:
      "Tailored WordPress and other CMS-based websites with easy content management, speed optimization, and SEO readiness.",
    overview:
      "I build WordPress and Elementor platforms designed so non-technical teams can update copy, imagery, and pages effortlessly — without sacrificing layout integrity, page speed, or on-page SEO.",
    deliverables: ["Custom Theme Builds", "Theme Customization", "CMS Handover", "On-Page SEO Setup"],
    included: [
      "Custom WordPress and Elementor page/layout systems",
      "Theme customization tailored to brand identity",
      "Clean editing workflows for teams managing content day to day",
      "Lighter asset setup and speed optimization",
      "On-page SEO metadata and semantic heading structure",
      "Guided handover walkthrough after launch",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail: "We talk through your goals, audience, content and deadlines so the scope is clear before any work starts.",
      },
      {
        step: "02",
        title: "Plan & design",
        detail: "I map the structure and key pages, then agree the look and feel before development begins.",
      },
      {
        step: "03",
        title: "Build & test",
        detail: "I build the site, connect forms and integrations, and test on real devices and browsers.",
      },
      {
        step: "04",
        title: "Launch & support",
        detail: "I take the site live, check everything in production and stay available for changes after launch.",
      },
    ],
    faqs: [
      {
        question: "Will I be able to edit my own pages?",
        answer:
          "Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.",
      },
      {
        question: "Do you customise existing WordPress themes?",
        answer:
          "Yes. I can customise a theme or build a bespoke layout depending on what your project needs.",
      },
      {
        question: "Can you make my WordPress site faster?",
        answer:
          "Yes. I can review and improve loading speed through lighter layouts, optimised images and cleaner setup.",
      },
    ],
    metaTitle: "WordPress & CMS Development in Bangalore | Dheeraj Kumar",
    metaDescription:
      "WordPress and CMS website development in Bengaluru with easy content management, speed optimisation and SEO-ready setup.",
  },
  {
    index: "06",
    id: "website-management",
    title: "Website Management",
    shortDesc: "Updates, backups, security",
    summary:
      "Ongoing updates, backups, security hardening, and performance monitoring to keep your site running smoothly.",
    overview:
      "Launching a website is only the beginning. I provide ongoing content updates, plugin maintenance, backups, security hardening, and speed checks — including for sites originally built by other teams.",
    deliverables: ["Content Updates", "Plugin Maintenance", "Uptime & Backups", "Speed Checks"],
    included: [
      "Audit of current site health, speed, security, and backups",
      "Routine plugin, theme, and core software updates",
      "Scheduled backup setup and security hardening checks",
      "Quick text, image, and page content updates as needed",
      "Ongoing performance checks and availability monitoring",
      "Issue resolution for inherited WordPress, Shopify, or custom sites",
    ],
    process: [
      {
        step: "01",
        title: "Review",
        detail: "I check your site's current state, including speed, security, backups and anything that is broken.",
      },
      {
        step: "02",
        title: "Fix & secure",
        detail: "I fix issues and put backups and updates in place.",
      },
      {
        step: "03",
        title: "Maintain",
        detail: "I handle updates and content changes as you need them.",
      },
      {
        step: "04",
        title: "Monitor",
        detail: "I keep an eye on speed and availability and flag problems early.",
      },
    ],
    faqs: [
      {
        question: "Do you maintain websites you did not build?",
        answer:
          "Yes. I start with a review of the site and then take over routine maintenance.",
      },
      {
        question: "What does website maintenance include?",
        answer:
          "Typically content updates, plugin and software updates, backups, security checks and performance checks.",
      },
      {
        question: "Can you make small content changes quickly?",
        answer:
          "Yes. Text, image and page updates are part of ongoing management.",
      },
    ],
    metaTitle: "Website Maintenance & Management Services | Dheeraj Kumar",
    metaDescription:
      "Ongoing website maintenance from Bengaluru: content updates, plugin maintenance, backups, security and speed checks to keep your site running smoothly.",
  },
];

export const FAQS: FaqItem[] = [
  // General (from Homepage 07 — FAQ)
  {
    id: "gen-1",
    category: "General",
    question: "Are you available for freelance web development?",
    answer:
      "Yes. I take on freelance web development, Shopify and UI/UX projects. Send your requirements through the contact form, by email or by phone.",
  },
  {
    id: "gen-2",
    category: "General",
    question: "Do you only work with businesses in Bangalore?",
    answer:
      "No. I am based in Bengaluru and have built websites for clients in India, Australia and the UAE, working remotely.",
  },
  {
    id: "gen-3",
    category: "General",
    question: "Which platforms do you build websites on?",
    answer:
      "Shopify for online stores, WordPress (including Elementor) for content-managed sites, and HTML, CSS and JavaScript for custom builds.",
  },
  {
    id: "gen-4",
    category: "General",
    question: "Can you maintain or fix an existing website?",
    answer:
      "Yes. I handle content updates, plugin maintenance, backups, security and speed checks, including on sites I did not build.",
  },
  // Web & Process (from service & location subpages)
  {
    id: "web-1",
    category: "Web & Process",
    question: "How long does a website take to build?",
    answer:
      "It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms and online stores take longer. I confirm a timeline once I understand your requirements.",
  },
  {
    id: "web-2",
    category: "Web & Process",
    question: "Will my website be SEO friendly?",
    answer:
      "Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site.",
  },
  {
    id: "web-3",
    category: "Web & Process",
    question: "What affects the cost of a website?",
    answer:
      "Mainly the number of pages, the amount of custom design and functionality, whether you need e-commerce, and how much content is ready. I share a clear scope and quote after understanding your requirements, so there are no surprises.",
  },
  {
    id: "web-4",
    category: "Web & Process",
    question: "How do we get started?",
    answer:
      "Send a short brief through the contact form with what you need, your timeline and any reference websites you like. I'll reply with questions or a proposed scope and next steps.",
  },
  {
    id: "web-5",
    category: "Web & Process",
    question: "Why hire a freelance web developer instead of an agency?",
    answer:
      "You work directly with the person building your site, which means faster answers and fewer layers between you and the work. Agencies can suit very large projects; for most business websites and online stores, a dedicated freelancer is a flexible and practical option.",
  },
  // Shopify
  {
    id: "shop-1",
    category: "Shopify",
    question: "Can you build a Shopify theme from my design?",
    answer:
      "Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.",
  },
  {
    id: "shop-2",
    category: "Shopify",
    question: "Do you support Arabic and multiple currencies?",
    answer:
      "Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.",
  },
  {
    id: "shop-3",
    category: "Shopify",
    question: "Do you set up products and collections?",
    answer:
      "Yes. I can structure collections and navigation and set up the store so it is ready for you to manage day to day.",
  },
  {
    id: "shop-4",
    category: "Shopify",
    question: "Can you work with an existing Shopify store?",
    answer:
      "Yes. I can improve or extend an existing store, such as new pages, layout changes or theme customisation.",
  },
  // WordPress & Care
  {
    id: "wp-1",
    category: "WordPress & Care",
    question: "Will I be able to edit my own pages?",
    answer:
      "Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.",
  },
  {
    id: "wp-2",
    category: "WordPress & Care",
    question: "Do you customise existing WordPress themes?",
    answer:
      "Yes. I can customise a theme or build a bespoke layout depending on what your project needs.",
  },
  {
    id: "wp-3",
    category: "WordPress & Care",
    question: "Can you make my WordPress site faster?",
    answer:
      "Yes. I can review and improve loading speed through lighter layouts, optimised images and cleaner setup.",
  },
  {
    id: "wp-4",
    category: "WordPress & Care",
    question: "What does website maintenance include?",
    answer:
      "Typically content updates, plugin and software updates, backups, security checks and performance checks.",
  },
  // UI/UX & Responsive
  {
    id: "ux-1",
    category: "UI/UX & Responsive",
    question: "What is the difference between UI and UX design?",
    answer:
      "UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together.",
  },
  {
    id: "ux-2",
    category: "UI/UX & Responsive",
    question: "Will I get a prototype before development starts?",
    answer:
      "Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.",
  },
  {
    id: "ux-3",
    category: "UI/UX & Responsive",
    question: "Can the same person design and develop my website?",
    answer:
      "Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems.",
  },
  {
    id: "ux-4",
    category: "UI/UX & Responsive",
    question: "Can you make my existing website mobile friendly?",
    answer:
      "Yes. I can review your current site and fix layout, navigation and usability problems on phones and tablets.",
  },
];

export const SERVICE_FORM_OPTIONS = [
  "General Inquiry",
  "UI/UX Design",
  "Web Development",
  "Shopify Development",
  "Responsive Design",
  "CMS Development",
  "Website Management",
];
