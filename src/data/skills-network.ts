export interface SkillNode {
  id: string;
  label: string;
  symbol: string;
  cluster: "UI/UX & Visual" | "Platforms & CMS" | "Frontend & QA";
  summary: string;
  /** 2D orbital layout coordinates (percentage box 0..100) for interactive molecular network */
  x: number;
  y: number;
  connections: string[];
}

/**
 * Verified skills and capabilities extracted strictly from https://dheeraj-the-developer.vercel.app/.
 * Zero fabricated proficiency ratings or unverified frameworks.
 */
export const SKILL_NODES: SkillNode[] = [
  // Core Platforms & CMS Cluster (Center-Left)
  {
    id: "shopify",
    label: "Shopify",
    symbol: "Sh",
    cluster: "Platforms & CMS",
    summary: "End-to-end Shopify storefronts, custom themes, collections, bilingual setups (EN/AR), and multi-currency pricing.",
    x: 24,
    y: 36,
    connections: ["themes", "ecommerce", "multilang", "html5", "css3", "uiux", "seo"],
  },
  {
    id: "wordpress",
    label: "WordPress",
    symbol: "Wp",
    cluster: "Platforms & CMS",
    summary: "Custom WordPress websites and theme customization engineered for effortless day-to-day team editing.",
    x: 42,
    y: 66,
    connections: ["elementor", "themes", "cms-handoff", "seo", "maintenance", "responsive"],
  },
  {
    id: "elementor",
    label: "Elementor",
    symbol: "El",
    cluster: "Platforms & CMS",
    summary: "Structured, conversion-focused WordPress layouts built with maintainable Elementor sections.",
    x: 26,
    y: 74,
    connections: ["wordpress", "responsive", "css3", "cms-handoff"],
  },
  {
    id: "themes",
    label: "Custom Themes",
    symbol: "Th",
    cluster: "Platforms & CMS",
    summary: "Turning approved designs into bespoke Shopify and WordPress themes faithful down to layout hierarchy.",
    x: 19,
    y: 55,
    connections: ["shopify", "wordpress", "html5", "css3", "javascript", "uiux"],
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    symbol: "Ec",
    cluster: "Platforms & CMS",
    summary: "Product merchandising, collection architecture, discovery sets, and streamlined mobile cart flows.",
    x: 14,
    y: 23,
    connections: ["shopify", "multilang", "responsive", "uiux"],
  },
  {
    id: "multilang",
    label: "EN/AR & Multi-Currency",
    symbol: "Ml",
    cluster: "Platforms & CMS",
    summary: "English and Arabic storefronts with multi-currency pricing (AED, QAR, SAR, USD) for UAE and global markets.",
    x: 48,
    y: 13,
    connections: ["shopify", "ecommerce", "accessibility"],
  },
  {
    id: "cms-handoff",
    label: "CMS Handoff",
    symbol: "Ch",
    cluster: "Platforms & CMS",
    summary: "Clear content workflows and guided handovers so client teams can edit text, images, and pages independently.",
    x: 48,
    y: 88,
    connections: ["wordpress", "elementor", "maintenance", "seo"],
  },
  {
    id: "seo",
    label: "On-Page SEO",
    symbol: "Se",
    cluster: "Platforms & CMS",
    summary: "Semantic HTML, clean URLs, structured metadata, and fast-loading layouts ready for search discoverability.",
    x: 68,
    y: 84,
    connections: ["wordpress", "shopify", "html5", "speed", "accessibility"],
  },
  {
    id: "maintenance",
    label: "Security & Care",
    symbol: "Sm",
    cluster: "Platforms & CMS",
    summary: "Ongoing updates, plugin care, scheduled backups, security hardening, and uptime checks across live sites.",
    x: 24,
    y: 89,
    connections: ["wordpress", "cms-handoff", "speed"],
  },

  // Frontend & Engineering Cluster (Center-Right)
  {
    id: "html5",
    label: "HTML5",
    symbol: "H5",
    cluster: "Frontend & QA",
    summary: "Accessible, semantic markup forming the structural backbone of custom and CMS-driven websites.",
    x: 52,
    y: 44,
    connections: ["css3", "javascript", "bootstrap", "seo", "accessibility", "shopify", "themes"],
  },
  {
    id: "css3",
    label: "CSS3",
    symbol: "C3",
    cluster: "Frontend & QA",
    summary: "Fluid typography, clean grid systems, custom styling, and refined motion built for cross-device consistency.",
    x: 66,
    y: 48,
    connections: ["html5", "javascript", "bootstrap", "responsive", "shopify", "elementor", "themes"],
  },
  {
    id: "javascript",
    label: "JavaScript",
    symbol: "Js",
    cluster: "Frontend & QA",
    summary: "Interactive UI components, form workflows, dynamic states, and crisp client-side behavior.",
    x: 64,
    y: 30,
    connections: ["html5", "css3", "responsive", "themes", "speed"],
  },
  {
    id: "bootstrap",
    label: "Bootstrap",
    symbol: "Bs",
    cluster: "Frontend & QA",
    summary: "Reliable responsive grid scaffolding and component utilities for rapid, maintainable front-end delivery.",
    x: 84,
    y: 62,
    connections: ["html5", "css3", "responsive"],
  },
  {
    id: "responsive",
    label: "Responsive Design",
    symbol: "Rd",
    cluster: "Frontend & QA",
    summary: "Mobile-first layouts verified across phones, tablets, desktops, and common browsers with touch ergonomics.",
    x: 80,
    y: 44,
    connections: ["css3", "javascript", "bootstrap", "wordpress", "elementor", "accessibility", "uiux", "ecommerce"],
  },
  {
    id: "speed",
    label: "Performance QA",
    symbol: "Pf",
    cluster: "Frontend & QA",
    summary: "Lighter layouts, optimized images, cross-device QA, and ongoing speed checks for reliable delivery.",
    x: 82,
    y: 76,
    connections: ["seo", "maintenance", "javascript", "responsive"],
  },
  {
    id: "accessibility",
    label: "Accessibility",
    symbol: "A1",
    cluster: "Frontend & QA",
    summary: "Readable hierarchy, compassionate healthcare/care layouts, semantic structure, and clear enquiry paths.",
    x: 56,
    y: 65,
    connections: ["html5", "seo", "responsive", "uiux", "multilang"],
  },

  // UI/UX & Visual Systems Cluster (Upper-Right)
  {
    id: "uiux",
    label: "UI/UX Design",
    symbol: "Ux",
    cluster: "UI/UX & Visual",
    summary: "Information architecture, user flows, wireframes, and visual hierarchy designed before implementation.",
    x: 44,
    y: 30,
    connections: ["adobe-xd", "photoshop", "responsive", "shopify", "themes", "ecommerce", "accessibility"],
  },
  {
    id: "adobe-xd",
    label: "Adobe XD",
    symbol: "Xd",
    cluster: "UI/UX & Visual",
    summary: "Wireframes and clickable interactive prototypes reviewed before front-end development begins.",
    x: 78,
    y: 16,
    connections: ["uiux", "photoshop", "responsive"],
  },
  {
    id: "photoshop",
    label: "Photoshop",
    symbol: "Ps",
    cluster: "UI/UX & Visual",
    summary: "Visual craft, imagery preparation, and editorial art direction for web and storefront experiences.",
    x: 88,
    y: 30,
    connections: ["uiux", "adobe-xd", "themes"],
  },
];

export const SKILL_EDGES: [string, string][] = (() => {
  const seen = new Set<string>();
  const edges: [string, string][] = [];
  for (const node of SKILL_NODES) {
    for (const target of node.connections) {
      const key = [node.id, target].sort().join("::");
      if (!seen.has(key) && SKILL_NODES.some((n) => n.id === target)) {
        seen.add(key);
        edges.push([node.id, target]);
      }
    }
  }
  return edges;
})();
