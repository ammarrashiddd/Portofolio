export type Accent = "lime" | "blue" | "dark";

export interface Project {
  slug: string;
  title: string;
  description: string;
  role: string;
  problem: string;
  approach: string;
  highlights: string[];
  stack: string[];
  category: "Full Stack" | "AI";
  year: string;
  demo?: string;
  github?: string;
  accent: Accent;
  featured: boolean;
}

/** Dummy projects. Edit or replace these with your real work. */
export const projects: Project[] = [
  {
    slug: "nusa-commerce",
    title: "Nusa Commerce",
    description:
      "An online store with a product catalog, shopping cart, and admin dashboard. Stripe handles payments, and inventory syncs automatically.",
    role: "Full stack developer",
    problem:
      "Small sellers manage inventory in spreadsheets and orders in chat, which often leads to inaccurate stock counts.",
    approach:
      "The catalog, cart, and Stripe payments work as one flow. Payment webhooks update inventory to prevent duplicate deductions.",
    highlights: [
      "Checkout takes three steps",
      "Inventory updates after payment is confirmed",
      "An admin dashboard for orders and products",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    category: "Full Stack",
    year: "2025",
    demo: "https://example.com",
    github: "https://github.com/rakapratama",
    accent: "lime",
    featured: true,
  },
  {
    slug: "asisten-ai-produk",
    title: "AI Product Assistant",
    description:
      "A customer support chatbot that answers questions from product documentation using RAG and cites its sources.",
    role: "AI engineer",
    problem:
      "Support teams answer the same questions repeatedly because documentation is spread across many pages.",
    approach:
      "Documentation is split into smaller chunks and stored in pgvector. The model answers only from relevant chunks and includes its sources.",
    highlights: [
      "Answers include links to source pages",
      "Questions outside the documentation receive an 'I don't know' response",
      "Evaluated against 40 test questions before release",
    ],
    stack: ["React", "Python", "OpenAI API", "pgvector"],
    category: "AI",
    year: "2025",
    demo: "https://example.com",
    github: "https://github.com/rakapratama",
    accent: "blue",
    featured: true,
  },
  {
    slug: "kanban-kolaboratif",
    title: "Collaborative Kanban Board",
    description:
      "A real-time task board for small teams, with drag-and-drop, comments, and notifications without refreshing the page.",
    role: "Frontend developer",
    problem:
      "Small teams need a task board they can update together without refreshing the page.",
    approach:
      "Firebase Realtime Database syncs cards and comments, while the Vue interface updates the board as events arrive.",
    highlights: [
      "Drag and drop cards between columns",
      "Real-time comments and notifications",
      "Works on mobile screens",
    ],
    stack: ["Vue.js", "Firebase", "Tailwind CSS"],
    category: "Full Stack",
    year: "2024",
    github: "https://github.com/rakapratama",
    accent: "dark",
    featured: false,
  },
  {
    slug: "catatan-belajar-ai",
    title: "AI Learning Notes",
    description:
      "A repository of AI integration notes and experiments, including prompts, RAG architectures, and evaluation results.",
    role: "Writer and maintainer",
    problem:
      "AI experiments are easy to lose in chat histories and scattered notebooks.",
    approach:
      "Each experiment is documented in a Markdown page with its prompt, architecture, and evaluation results, then built as a static site with Astro.",
    highlights: [
      "One page for each experiment",
      "Prompts and evaluation results stay together",
      "Full-text search without a backend",
    ],
    stack: ["Astro", "Markdown", "TypeScript"],
    category: "AI",
    year: "2024",
    github: "https://github.com/rakapratama",
    accent: "lime",
    featured: false,
  },
  {
    slug: "dashboard-analitik",
    title: "Analytics Dashboard",
    description:
      "A compact dashboard for tracking sales and traffic, with date filters and CSV exports.",
    role: "Full stack developer",
    problem:
      "Preparing monthly sales reports from CSV exports takes a full workday.",
    approach:
      "Transactions are aggregated in PostgreSQL, displayed in charts with date filters, and available for export to CSV.",
    highlights: [
      "Filter dates without reloading the page",
      "CSV exports respect the active filters",
      "Aggregation queries are indexed for a year's worth of data",
    ],
    stack: ["Next.js", "Drizzle", "PostgreSQL", "Chart.js"],
    category: "Full Stack",
    year: "2023",
    github: "https://github.com/rakapratama",
    accent: "blue",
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
