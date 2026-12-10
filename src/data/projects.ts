export type Accent = "lime" | "blue" | "dark";
export type ProjectCategory = "Full Stack" | "AI";

export interface Project {
  slug: string;
  title: string;
  description: string;
  role: string;
  problem: string;
  approach: string;
  highlights: string[];
  stack: string[];
  category: ProjectCategory[];
  year: string;
  demo?: string;
  github?: string;
  accent: Accent;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "gtek-earthquake-preparedness",
    title: "GTek — Earthquake Preparedness Platform",
    description:
      "An all-in-one earthquake preparedness web platform for Indonesian communities combining interactive seismic dashboards, location-based risk analysis, AI evacuation guidance, and crowdsourced damage reports.",
    role: "Full-Stack & AI Engineer",
    problem:
      "Communities in earthquake-prone regions of Indonesia lack a unified, accessible tool to interpret local seismic risk, receive actionable context-aware evacuation instructions, and verify real-time ground conditions during emergencies.",
    approach:
      "Built a full-stack Next.js 16 application backed by PostgreSQL and Prisma, integrating React-Leaflet seismic maps, structured Gemini AI risk interpretation with strict non-hallucination guardrails, and an evacuation assistant equipped with a deterministic rule-based safety fallback when AI services are unreachable.",
    highlights: [
      "Structured Gemini AI outputs explain saved risk scores in Bahasa Indonesia without recalculating or fabricating metrics",
      "Context-aware evacuation assistant adapts guidance to user situation (indoor, high-rise, outdoor, coastal, driving) and special conditions with a reliable rule-based fallback",
      "Community reporting feed with severity filtering (Ringan to Darurat), verification voting, and multi-provider authentication (NextAuth Google OAuth, custom GitHub OAuth, and JWT)",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Google Gemini API",
      "React-Leaflet",
      "Tailwind CSS",
    ],
    category: ["Full Stack", "AI"],
    year: "2026",
    demo: "https://example.com",
    github: "https://github.com/ammarrashiddd",
    accent: "dark",
    featured: true,
  },
  {
    slug: "mono",
    title: "MONO Smart Budgeting",
    description:
      "An AI-powered personal finance web app that combines daily expense tracking, K-Means spending clustering, and Gemini AI financial advice.",
    role: "Full-Stack & AI Engineer",
    problem:
      "Manual expense tracking rarely reveals underlying spending habits, leaving everyday users unsure whether their cash flow is healthy or impulsive.",
    approach:
      "Built a full-stack Next.js app that classifies normalized transactions with a pre-trained K-Means model and feeds structured context into Gemini AI with SHA-256 caching and a local fallback.",
    highlights: [
      "Clusters spending into Hemat, Sedang, and Impulsif in under 1.2s with 92% accuracy",
      "Generates 50/30/20 budget reviews and goal insights via structured RAG with Gemini AI",
      "Cuts redundant API calls with SHA-256 hash caching and a local fallback engine",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "K-Means",
      "Gemini AI",
      "Tailwind CSS",
    ],
    category: ["Full Stack", "AI"],
    year: "2026",
    demo: "https://mono-smart-budgeting.vercel.app/",
    github: "https://github.com/ammarrashiddd",
    accent: "lime",
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const accentTheme: Record<
  Accent,
  {
    card: string;
    chip: string;
    meta: string;
    primary: string;
    secondary: string;
  }
> = {
  lime: {
    card: "bg-accent-lime text-surface-dark",
    chip: "border-black/15 bg-black/5",
    meta: "text-surface-dark/70",
    primary:
      "bg-surface-dark text-accent-lime hover:bg-accent-blue hover:text-text-light",
    secondary: "border border-black/20 text-surface-dark hover:bg-black/10",
  },
  blue: {
    card: "bg-accent-blue text-text-light",
    chip: "border-white/25 bg-white/10",
    meta: "text-white/75",
    primary:
      "bg-bg-light text-accent-blue hover:bg-accent-lime hover:text-surface-dark",
    secondary: "border border-white/30 text-text-light hover:bg-white/10",
  },
  dark: {
    card: "bg-surface-card text-text-light",
    chip: "border-white/20 bg-white/5",
    meta: "text-white/65",
    primary: "bg-accent-lime text-surface-dark hover:bg-bg-light",
    secondary: "border border-white/25 text-text-light hover:bg-white/10",
  },
};
