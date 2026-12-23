export interface CosmicChapter {
  id: string;
  index: string;
  shortLabel: string;
  navLabel: string;
  title: string;
  epoch: string;
  scale: string;
  /** Normalized start & end inside the continuous master timeline [0, 1] */
  start: number;
  end: number;
  /** Target scroll progress when clicking this chapter node */
  anchor: number;
  portfolioRole: string;
  accent: string;
}

export const COSMIC_CHAPTERS: CosmicChapter[] = [
  {
    id: "singularity",
    index: "01",
    shortLabel: "Singularity",
    navLabel: "Singularity",
    title: "The Singularity",
    epoch: "T = 0",
    scale: "10⁻³⁵ m",
    start: 0.0,
    end: 0.085,
    anchor: 0.0,
    portfolioRole: "The Opening",
    accent: "#F4F6FF",
  },
  {
    id: "big-bang",
    index: "02",
    shortLabel: "Big Bang",
    navLabel: "Identity",
    title: "The Big Bang",
    epoch: "T ≈ 10⁻³² s",
    scale: "10⁻²⁶ m → ∞",
    start: 0.085,
    end: 0.18,
    anchor: 0.125,
    portfolioRole: "Identity & Introduction",
    accent: "#63D9E8",
  },
  {
    id: "matter",
    index: "03",
    shortLabel: "Matter",
    navLabel: "About",
    title: "The First Matter",
    epoch: "T ≈ 10⁻⁶ s – 3 min",
    scale: "10⁻¹⁵ m",
    start: 0.18,
    end: 0.275,
    anchor: 0.225,
    portfolioRole: "About & Philosophy",
    accent: "#B8C2D4",
  },
  {
    id: "atoms",
    index: "04",
    shortLabel: "Atoms",
    navLabel: "Skills",
    title: "The Atomic Age",
    epoch: "T ≈ 380,000 yr",
    scale: "10⁻¹⁰ m",
    start: 0.275,
    end: 0.375,
    anchor: 0.325,
    portfolioRole: "Skills & Expertise",
    accent: "#63D9E8",
  },
  {
    id: "stars",
    index: "05",
    shortLabel: "Stars",
    navLabel: "Process",
    title: "The First Stars",
    epoch: "T ≈ 100 Myr",
    scale: "10¹¹ m",
    start: 0.375,
    end: 0.465,
    anchor: 0.42,
    portfolioRole: "Development Process",
    accent: "#E5B96D",
  },
  {
    id: "elements",
    index: "06",
    shortLabel: "Elements",
    navLabel: "Projects",
    title: "The Elements of Creation",
    epoch: "T ≈ 1 – 9 Gyr",
    scale: "10¹⁶ m",
    start: 0.465,
    end: 0.585,
    anchor: 0.525,
    portfolioRole: "Selected Work (12 Projects)",
    accent: "#E5B96D",
  },
  {
    id: "worlds",
    index: "07",
    shortLabel: "Worlds",
    navLabel: "Experience",
    title: "The Evolution of Worlds",
    epoch: "T ≈ 4.6 Gyr ago",
    scale: "10⁷ m",
    start: 0.585,
    end: 0.675,
    anchor: 0.63,
    portfolioRole: "Career Journey (4 Roles)",
    accent: "#B7A6F5",
  },
  {
    id: "life",
    index: "08",
    shortLabel: "Life",
    navLabel: "Education",
    title: "The Emergence of Life",
    epoch: "T ≈ 3.8 Gyr ago",
    scale: "10⁻⁶ m",
    start: 0.675,
    end: 0.755,
    anchor: 0.715,
    portfolioRole: "Education & Disciplines",
    accent: "#63D9E8",
  },
  {
    id: "intelligence",
    index: "09",
    shortLabel: "Intelligence",
    navLabel: "Testimonials",
    title: "The Age of Intelligence",
    epoch: "Present Era",
    scale: "10⁻¹ m",
    start: 0.755,
    end: 0.835,
    anchor: 0.795,
    portfolioRole: "Collaboration & Testimonials",
    accent: "#B7A6F5",
  },
  {
    id: "digital",
    index: "10",
    shortLabel: "Digital",
    navLabel: "Ecosystem & FAQ",
    title: "The Digital Universe",
    epoch: "Information Age",
    scale: "Bits → Systems",
    start: 0.835,
    end: 0.918,
    anchor: 0.875,
    portfolioRole: "Services, Blog & FAQ",
    accent: "#63D9E8",
  },
  {
    id: "infinity",
    index: "11",
    shortLabel: "Infinity",
    navLabel: "Contact",
    title: "Infinity",
    epoch: "Now → ∞",
    scale: "∞",
    start: 0.918,
    end: 1.0,
    anchor: 0.96,
    portfolioRole: "Contact & Next Creation",
    accent: "#F4F6FF",
  },
];

export const PROGRESS_RAIL_LABELS = [
  { id: "singularity", label: "SINGULARITY" },
  { id: "matter", label: "MATTER" },
  { id: "stars", label: "STARS" },
  { id: "worlds", label: "WORLDS" },
  { id: "life", label: "LIFE" },
  { id: "intelligence", label: "INTELLIGENCE" },
  { id: "digital", label: "DIGITAL" },
  { id: "infinity", label: "INFINITY" },
];

export function getActiveChapter(progress: number): CosmicChapter {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = COSMIC_CHAPTERS.length - 1; i >= 0; i--) {
    if (clamped >= COSMIC_CHAPTERS[i].start) {
      return COSMIC_CHAPTERS[i];
    }
  }
  return COSMIC_CHAPTERS[0];
}
