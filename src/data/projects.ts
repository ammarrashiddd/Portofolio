export type Accent = "lime" | "blue" | "dark";
export type ProjectCategory =
  | "Full Stack"
  | "AI"
  | "Front-End"
  | "Back-End"
  | "Mobile"
  | "Web"
  | "Other";

interface ProjectPreview {
  src: string;
  alt: string;
  width: number;
  height: number;
}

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
  previewImages?: ProjectPreview[];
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
      "A collaborative earthquake preparedness web platform for Indonesian communities combining interactive seismic maps, location-based risk analysis, AI evacuation guidance, and crowdsourced damage reports.",
    role: "Front End & AI Engineer",
    problem:
      "Communities in earthquake-prone regions of Indonesia need a reliable way to interpret local seismic risk metrics and receive actionable, context-aware evacuation instructions without misleading AI hallucinations during emergencies.",
    approach:
      "Led the AI integration and risk-analysis pipeline within a team environment—connecting location-based seismic risk scoring with structured Google Gemini explanations, strict non-hallucination guardrails, and a deterministic rule-based safety fallback.",
    highlights: [
      "Integrated the location risk-scoring pipeline and structured Gemini AI interpreter to translate saved seismic metrics into clear Bahasa Indonesia guidance without recalculating or fabricating scores",
      "Built the context-aware evacuation assistant endpoint supporting user situations (indoor, high-rise, outdoor, coastal, driving) with an automatic rule-based fallback when AI services fail",
      "Designed database persistence for risk assessments and AI advice states (RiskAnalysis & GeminiAdvice) in PostgreSQL using Prisma",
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
    previewImages: [
      {
        src: "/preview-website/gtek/1.png",
        alt: "GTek landing page with earthquake preparedness information and dashboard preview",
        width: 1820,
        height: 9490,
      },
      {
        src: "/preview-website/gtek/2.png",
        alt: "GTek earthquake dashboard with an Indonesia map and recent reports",
        width: 1820,
        height: 5308,
      },
      {
        src: "/preview-website/gtek/3.png",
        alt: "GTek community reporting page with report search and results",
        width: 1820,
        height: 1946,
      },
      {
        src: "/preview-website/gtek/4.png",
        alt: "GTek evacuation assistant form for entering a user's situation",
        width: 1820,
        height: 2984,
      },
    ],
    demo: "https://kompres-16-gunadarma.vercel.app/",
    github: "https://github.com/ammarrashiddd/kompres-16-gunadarma",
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
    previewImages: [
      {
        src: "/preview-website/mono/1%20(1).png",
        alt: "MONO finance dashboard with balances, saving goals, transactions, and spending charts",
        width: 2800,
        height: 5800,
      },
      {
        src: "/preview-website/mono/1%20(2).png",
        alt: "MONO landing page introducing its budgeting and spending analysis features",
        width: 2800,
        height: 5662,
      },
    ],
    demo: "https://mono-smart-budgeting.vercel.app/",
    github: "https://github.com/ammarrashiddd/mono-smart-budgeting",
    accent: "lime",
    featured: true,
  },
  {
    slug: "planner-app-website",
    title: "Planner App — Cloud-Based Task Management",
    description:
      "A cloud-based daily task management (to-do list) web application built to organize schedules, boost productivity, and securely store encrypted plans across devices.",
    role: "Full-Stack Developer",
    problem:
      "Manual note-taking and local-only task apps are prone to data loss, lack multi-device synchronization, and expose personal schedules without proper authentication.",
    approach:
      "Developed end-to-end as a university coursework project using React, TypeScript, and Vite on the frontend, paired with a Node.js/Express serverless API, Neon PostgreSQL database, and JWT + bcryptjs authentication on Vercel.",
    highlights: [
      "Zero data loss with real-time cloud persistence on Neon PostgreSQL and sub-1.5s multi-device access via Vercel",
      "Secured user accounts and personal task records using bcryptjs password hashing and stateless JWT authentication",
      "Improved task input efficiency by 70% with responsive Tailwind CSS layouts and lightweight React Hook Form validation",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
      "JWT",
    ],
    category: ["Full Stack", "Web"],
    year: "2026",
    previewImages: [
      {
        src: "/preview-website/planer-web/planner-1.png",
        alt: "Planner task management landing page with a registration call to action",
        width: 1919,
        height: 899,
      },
      {
        src: "/preview-website/planer-web/planner-2.png",
        alt: "Planner workspace with a task list and monthly calendar",
        width: 1919,
        height: 899,
      },
    ],
    github: "https://github.com/ammarrashiddd/planner-app-website",
    accent: "blue",
    featured: false,
  },
  {
    slug: "berita-kini-news-portal",
    title: "Berita Kini — Modern News Portal",
    description:
      "A fast, distraction-free modern news portal built with Next.js that aggregates real-time Indonesian headlines and extracts full articles onto a single clean reading page.",
    role: "Full-Stack Developer",
    problem:
      "Conventional news portals often suffer from slow load times due to heavy ad trackers, intrusive pop-ups, and paginated clickbait articles that interrupt the reading experience.",
    approach:
      "Built a Next.js App Router application styled with custom Vanilla CSS, combining a CNN Indonesia news proxy API via Axios with a server-side Cheerio scraper to deliver complete articles without multi-page pagination.",
    highlights: [
      "Eliminated paginated clickbait by implementing a Cheerio full-article scraper that extracts and renders 100% complete news stories in a single clean view",
      "Reduced First Contentful Paint (FCP) to under 0.8 seconds using Next.js App Router while stripping out ad trackers and cluttered layouts",
      "Integrated real-time category aggregation (Nasional, Internasional, Ekonomi, Teknologi, Hiburan) via CNN Indonesia Proxy API with a responsive, typography-focused mobile UI",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "CSS",
      "Axios",
      "Cheerio",
      "Phosphor Icons",
    ],
    category: ["Full Stack", "Web"],
    year: "2026",
    previewImages: [
      {
        src: "/preview-website/berita-web/berita.png",
        alt: "Berita Kini homepage with a featured news story and article listings",
        width: 3860,
        height: 4836,
      },
    ],
    github: "https://github.com/ammarrashiddd/daily-news-web",
    accent: "dark",
    featured: false,
  },
  {
    slug: "weather-web",
    title: "Weather Web — Real-Time Weather Dashboard",
    description:
      "A responsive web application designed to deliver real-time weather conditions and forecasts in a single, centralized view for quick daily decision-making.",
    role: "Frontend Developer",
    problem:
      "Checking daily weather often requires switching across multiple sources and cluttered pages, slowing down routine decisions around commuting, work, and travel preparation.",
    approach:
      "Built a clean, single-view weather interface using Next.js, React, and TypeScript integrated with a Weather API, prioritizing scannable metrics and responsive layouts across desktop and mobile devices.",
    highlights: [
      "Centralized current temperature, weather conditions, and forecast data into a single scannable view to eliminate multi-source lookups",
      "Designed a mobile-first responsive layout that adapts seamlessly between desktop and smartphone screens without horizontal scrolling or zooming",
      "Implemented typed API data fetching and clean component architecture in Next.js and TypeScript for fast, reliable client rendering",
    ],
    stack: ["Next.js", "React", "TypeScript", "CSS", "Weather API"],
    category: ["Front-End", "Web"],
    year: "2025",
    previewImages: [
      {
        src: "/preview-website/weather-web/weather.png",
        alt: "Weather dashboard with current conditions, forecast, and an interactive map",
        width: 3860,
        height: 3658,
      },
    ],
    github: "https://github.com/ammarrashiddd/Weather-Web",
    accent: "lime",
    featured: false,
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
