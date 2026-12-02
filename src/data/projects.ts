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
      "Toko online dengan katalog, keranjang, dan dashboard admin. Pembayaran lewat Stripe dan stok tersinkron otomatis.",
    role: "Full stack developer",
    problem:
      "Penjual kecil mengelola stok di spreadsheet dan pesanan di chat, sehingga stok sering tidak sinkron.",
    approach:
      "Katalog, keranjang, dan pembayaran Stripe dibangun sebagai satu alur. Stok diperbarui lewat webhook pembayaran agar tidak terpotong dua kali.",
    highlights: [
      "Checkout selesai dalam tiga langkah",
      "Stok berkurang setelah pembayaran terkonfirmasi",
      "Dashboard admin untuk pesanan dan produk",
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
    title: "Asisten AI Produk",
    description:
      "Chatbot dukungan pelanggan yang menjawab dari dokumentasi produk memakai RAG, dengan kutipan sumber di setiap jawaban.",
    role: "AI engineer",
    problem:
      "Tim dukungan menjawab pertanyaan yang sama berulang kali karena dokumentasi tersebar di banyak halaman.",
    approach:
      "Dokumentasi dipecah menjadi potongan kecil dan disimpan di pgvector. Model hanya menjawab dari potongan yang relevan, lalu menyertakan sumbernya.",
    highlights: [
      "Jawaban menyertakan tautan ke halaman sumber",
      "Pertanyaan di luar dokumentasi dijawab tidak tahu",
      "Evaluasi 40 pertanyaan uji sebelum rilis",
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
    title: "Kanban Kolaboratif",
    description:
      "Papan tugas real-time untuk tim kecil: drag-and-drop, komentar, dan notifikasi tanpa perlu refresh.",
    role: "Frontend developer",
    problem:
      "Tim kecil butuh papan tugas yang bisa diubah bersama tanpa menekan refresh.",
    approach:
      "Firebase Realtime Database menyinkronkan kartu dan komentar, sementara antarmuka Vue memperbarui papan langsung dari event.",
    highlights: [
      "Drag-and-drop antar kolom",
      "Komentar dan notifikasi real-time",
      "Nyaman dipakai di layar ponsel",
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
    title: "Catatan Belajar AI",
    description:
      "Repositori catatan dan eksperimen integrasi AI: prompt, arsitektur RAG, dan hasil evaluasi tiap percobaan.",
    role: "Penulis dan maintainer",
    problem:
      "Eksperimen AI mudah hilang di riwayat chat dan notebook yang berserakan.",
    approach:
      "Setiap eksperimen dicatat sebagai halaman Markdown berisi prompt, arsitektur, dan hasil evaluasi, lalu dibangun statis dengan Astro.",
    highlights: [
      "Satu halaman per eksperimen",
      "Prompt dan hasil evaluasi tersimpan bersama",
      "Pencarian teks penuh tanpa backend",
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
    title: "Dashboard Analitik",
    description:
      "Dashboard ringkas untuk memantau penjualan dan trafik, dengan filter periode dan ekspor CSV.",
    role: "Full stack developer",
    problem:
      "Laporan penjualan bulanan disusun manual dari ekspor CSV dan memakan satu hari kerja.",
    approach:
      "Transaksi diagregasi di PostgreSQL, ditampilkan sebagai grafik dengan filter periode, lalu bisa diekspor kembali ke CSV.",
    highlights: [
      "Filter periode tanpa memuat ulang halaman",
      "Ekspor CSV mengikuti filter aktif",
      "Query agregasi diindeks untuk data setahun",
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
