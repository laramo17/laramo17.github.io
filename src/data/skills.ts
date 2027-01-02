import type { SkillGroupData } from "./types";

export const skills: SkillGroupData[] = [
  {
    category: "Dev",
    skills: [
      "Java",
      "Python",
      "Django",
      "PHP",
      ".NET",
      "C",
      "C++",
      "React",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Data",
    skills: [
      "Power BI",
      "PowerPoint",
      "Pandas",
      "Plotly",
      "Databricks",
      "PostgreSQL",
      "Oracle SQL",
      "DBT",
    ],
  },
  {
    category: "AI & ML",
    skills: [
      { en: "LLM deployment (Ollama, vLLM)", fr: "Déploiement de modèles LLM (Ollama, vLLM)" },
      { en: "AI integration in applications", fr: "Intégration IA dans applications" },
      { en: "Intelligent automation (n8n)", fr: "Automatisation intelligente (n8n)" },
    ],
  },
  {
    category: { en: "Tools", fr: "Outils" },
    skills: [
      "Docker",
      "Kubernetes",
      "AWS",
      "GitHub",
      "Railway",
      "Vercel",
      "CI/CD",
      "Wireshark",
      "Cisco Packet Tracer",
      { en: "AI & API integration", fr: "Intégration IA & API" },
    ],
  },
];
