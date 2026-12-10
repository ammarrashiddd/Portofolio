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
    "I am a final-year Informatics Engineering student at Universitas Gunadarma specializing in full-stack web development. Backed by an early foundation in hardware architecture and systematic troubleshooting, I architect modern end-to-end web applications using Next.js, TypeScript, PostgreSQL, and Prisma ORM.",
    "Currently honing my AI engineering skills in the ASAH Next AI Engineer cohort by Dicoding, I focus on integrating functional AI agents and machine learning into web products. My recent work includes local K-Means clustering and cached Gemini API insights in a smart budgeting app (MONO), alongside an adaptive evacuation assistant in an earthquake preparedness platform (GTek).",
  ],
  github: "https://github.com/ammarrashiddd",
  linkedin: "https://www.linkedin.com/in/muhammad-ammar-rashid-7b7338322",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Prisma ORM",
    "Tailwind CSS",
    "Python",
    "GIT",
    "TensorFlow",
    "Google Gemini AI SDK",
    "Hugging Face Transformers",
  ],
  experience: [
    {
      role: "Next AI Engineer Cohort",
      company: "Asah led by Dicoding",
      period: "Aug 2026 — Present",
      summary:
        "Completing an intensive AI Engineering curriculum focused on industrial Machine Learning, Deep Learning, and Generative AI. Built Python multimodal document extraction pipelines and trained TensorFlow/Keras image classification models converted for web and mobile deployment.",
    },
    {
      role: "Full-Stack & Applied AI Developer (Scientific Research)",
      company: "MONO - Smart Budgeting Web App",
      period: "2026",
      summary:
        "Built a smart personal finance web application using Next.js, TypeScript, Prisma ORM, and PostgreSQL. Integrated local K-Means Clustering for expense pattern classification (<1.2s inference, 92% accuracy) and Google Gemini API with SHA-256 caching.",
    },
    {
      role: "Front End & AI Developer (Team Project)",
      company: "GTek - Earthquake Preparedness Platform",
      period: "2026",
      summary:
        "Architected an earthquake monitoring and risk analysis platform using Next.js, PostgreSQL, and React-Leaflet, featuring a Google Gemini API evacuation assistant with a rule-based safety fallback protocol.",
    },
    {
      role: "Hardware & Quality Control Intern (PRAKERIN)",
      company: "PT Tera Data Indonusa",
      period: "Sep 2021 — Dec 2021",
      summary:
        "Assembled computer hardware systems ensuring optimal integration across storage, memory, and processing units. Executed Quality Control component testing, systematic hardware troubleshooting, and daily technical audit documentation.",
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "Bachelor of Informatics Engineering (S1)",
      school: "Universitas Gunadarma",
      period: "2023 — Present",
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
      "Google Gemini SDK, structured outputs & guardrails",
      "Machine Learning (K-Means Clustering & TensorFlow)",
      "AI agents for workflow automation",
      "SHA-256 caching & rule-based safety fallbacks",
    ],
  },
  currentlyLearning: [
    "Custom Deep Learning model training from scratch",
    "Automated ML inference pipelines with GitHub Actions",
    "RAG (Retrieval-Augmented Generation) chatbot architecture",
    "Designing efficient, scalable backend API architectures",
    "Modular web architecture for team collaboration",
  ],
};
