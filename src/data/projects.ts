export type Accent = "lime" | "blue" | "dark";

export interface Project {
  slug: string;
  title: string;
  description: string;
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
      "Toko online dengan katalog, keranjang, dan dashboard admin. Pembayaran lewat Stripe dan stok tersinkron otomatis.",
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
    title: "Asisten AI Produk",
    description:
      "Chatbot dukungan pelanggan yang menjawab dari dokumentasi produk memakai RAG, dengan kutipan sumber di setiap jawaban.",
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
    title: "Kanban Kolaboratif",
    description:
      "Papan tugas real-time untuk tim kecil: drag-and-drop, komentar, dan notifikasi tanpa perlu refresh.",
    stack: ["Vue.js", "Firebase", "Tailwind CSS"],
    category: "Full Stack",
    year: "2024",
    github: "https://github.com/rakapratama",
    accent: "dark",
    featured: false,
  },
  {
    slug: "catatan-belajar-ai",
    title: "Catatan Belajar AI",
    description:
      "Repositori catatan dan eksperimen integrasi AI: prompt, arsitektur RAG, dan hasil evaluasi tiap percobaan.",
    stack: ["Astro", "Markdown", "TypeScript"],
    category: "AI",
    year: "2024",
    github: "https://github.com/rakapratama",
    accent: "lime",
    featured: false,
  },
  {
    slug: "dashboard-analitik",
    title: "Dashboard Analitik",
    description:
      "Dashboard ringkas untuk memantau penjualan dan trafik, dengan filter periode dan ekspor CSV.",
    stack: ["Next.js", "Drizzle", "PostgreSQL", "Chart.js"],
    category: "Full Stack",
    year: "2023",
    github: "https://github.com/rakapratama",
    accent: "blue",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
