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

export const site = {
  name: "Muhammad Ammar Rashid",
  firstName: "Ammar",
  lastName: "Rashid",
  role: "Full-Stack Developer",
  focus: "AI Integration",
  email: "ammar.rashid221@gmail.com",
  location: "Bekasi, Indonesia",
  availability: "Open to collaborations, internships, and job opportunities.",
  intro:
    "Hi! I'm an Informatics Engineering student at Universitas Gunadarma passionate about full-stack development and AI integration. Let's connect and build something great!",
  bio: [
    "I am a final-year Informatics Engineering student at Universitas Gunadarma focusing on full-stack web development. I specialize in architecting end-to-end applications, from relational database schemas and REST APIs to responsive user interfaces.",
    "Recently, I have been combining web technologies with applied AI. My work includes transaction pattern clustering and Google Gemini API integration in a smart budgeting app (MONO), as well as an adaptive evacuation assistant for an earthquake preparedness platform (GTek).",
  ],
  github: "https://github.com/ammarrashiddd",
  linkedin: "https://www.linkedin.com/in/muhammad-ammar-rashid-7b7338322",
  skills: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Prisma ORM",
    "Tailwind CSS",
    "Python",
    "TensorFlow",
    "Google Gemini AI SDK",
    "K-Means Clustering",
  ],
  experience: [
    {
      role: "Next AI Engineer Cohort",
      company: "ASAH 2026",
      period: "2026 to Present",
      summary:
        "Participating in an intensive Artificial Intelligence Engineering program focused on developing Python-based Machine Learning, Deep Learning, and Generative AI solutions.",
    },
    {
      role: "Full-Stack & Applied AI Developer (Scientific Research)",
      company: "MONO - Smart Budgeting Web App",
      period: "2026",
      summary:
        "Built a smart personal finance web application using Next.js, TypeScript, Prisma ORM, and PostgreSQL. Integrated local K-Means Clustering for expense pattern classification (<1.2s inference, 92% accuracy) and Google Gemini API with SHA-256 caching.",
    },
    {
      role: "Full-Stack & AI Developer (Personal Project)",
      company: "GTek - Earthquake Preparedness Platform",
      period: "2026",
      summary:
        "Architected an earthquake monitoring and risk analysis platform using Next.js, PostgreSQL, and React-Leaflet, featuring a Google Gemini API evacuation assistant with a rule-based safety fallback protocol.",
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "Bachelor of Informatics Engineering",
      school: "Universitas Gunadarma",
      period: "2023 to Present",
    },
    {
      degree: "IT - AI Agent for Programming (Score: 97/100)",
      school: "IBM SkillsBuild & Hacktiv8 Indonesia",
      period: "2026",
    },
    {
      degree: "MikroTik Certified Network Associate (MTCNA)",
      school: "MikroTik",
      period: "2022",
    },
  ] as EducationItem[],
  aiFocus: {
    title: "AI Integration",
    body: "Connecting language models and machine learning to products without sacrificing clarity, speed, or user control.",
    items: [
      "Google Gemini SDK & structured JSON output",
      "Machine Learning (K-Means Clustering & TensorFlow)",
      "AI agents for workflow automation",
      "SHA-256 caching & rule-based safety fallbacks",
    ],
  },
  currentlyLearning: [
    "Multimodal extraction & AI agent workflows",
    "ONNX model inference in web environments",
    "Linux VPS server deployment & management",
    "LLM inference cost and latency optimization",
  ],
};
