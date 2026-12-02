export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
}

/**
 * Dummy portfolio data. Replace every value here with your own — the pages
 * read from this file only, so nothing else needs editing.
 */
export const site = {
  name: "Raka Pratama",
  firstName: "Raka",
  lastName: "Pratama",
  role: "Full Stack Developer",
  focus: "AI Integration",
  email: "raka@example.com",
  location: "Bandung, Indonesia",
  availability: "Terbuka untuk kolaborasi dan tawaran kerja.",
  intro:
    "Full stack developer yang membangun produk web dari database sampai antarmuka, kini menyambungkan AI ke dalam alur kerja nyata.",
  bio: [
    "Saya mulai dari backend dan database, lalu terbawa ke frontend karena suka melihat produk jadi bisa dipakai orang. Sekarang fokus saya membangun aplikasi web yang rapi di kedua sisi.",
    "Belakangan ini saya belajar integrasi AI: bukan sekadar memanggil API model, tapi memikirkan di mana AI benar-benar membantu pengguna dan di mana justru mengganggu.",
  ],
  github: "https://github.com/rakapratama",
  linkedin: "https://linkedin.com/in/rakapratama",
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "Docker",
    "Python",
    "OpenAI API",
    "LangChain",
  ],
  experience: [
    {
      role: "Full Stack Developer",
      company: "Studio Digital Nusantara",
      period: "2024 — Sekarang",
      summary:
        "Membangun aplikasi internal dan klien dengan Next.js, Node.js, dan PostgreSQL, termasuk fitur pencarian dan ringkasan berbasis AI.",
    },
    {
      role: "Backend Developer",
      company: "Kriya Teknologi",
      period: "2022 — 2024",
      summary:
        "Merancang REST API, skema database, dan pipeline data, serta menjaga endpoint utama tetap cepat dan stabil.",
    },
    {
      role: "Web Developer (Freelance)",
      company: "Berbagai klien",
      period: "2021 — 2022",
      summary:
        "Membuat landing page dan toko online kecil dengan fokus pada performa dan kemudahan pengelolaan konten.",
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "S1 Teknik Informatika",
      school: "Universitas Nusantara",
      period: "2017 — 2021",
    },
    {
      degree: "Bootcamp Web Development",
      school: "Sekolah Koding Intensif",
      period: "2021",
    },
  ] as EducationItem[],
  aiFocus: {
    title: "Integrasi AI",
    body: "Menyambungkan model bahasa ke produk tanpa mengorbankan kejelasan dan kontrol pengguna.",
    items: [
      "LLM dan prompt engineering",
      "RAG dengan vector database",
      "AI agent untuk otomasi alur kerja",
      "Evaluasi kualitas jawaban",
    ],
  },
  currentlyLearning: [
    "Function calling & tool use",
    "Evaluasi RAG",
    "Struktur data untuk retrieval",
    "Biaya dan latensi inference",
  ],
};
