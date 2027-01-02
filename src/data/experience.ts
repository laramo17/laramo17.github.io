import type { ExperienceData } from "./types";

export const experiences: ExperienceData[] = [
  {
    role: {
      en: "Full-Stack Developer (Data & Security)",
      fr: "Développeur Full-Stack (Data & Sécurité)",
    },
    company: "Tabbaqi.com",
    startDate: { en: "June 2026", fr: "Juin 2026" },
    endDate: { en: "September 2026", fr: "Septembre 2026" },
    description: {
      en: "Design and deployment of a robust monolithic architecture, with an automated CI/CD pipeline and an advanced authentication system.",
      fr: "Conception et déploiement d'une architecture monolithique robuste, avec un pipeline CI/CD automatisé et un système d'authentification avancé.",
    },
    achievements: [
      {
        en: "Robust monolithic architecture: PostgreSQL, production deployment (Railway backend, Vercel frontend)",
        fr: "Architecture monolithique robuste : PostgreSQL, déploiement production (Railway backend, Vercel frontend)",
      },
      {
        en: "Automated CI/CD pipeline: containerization, multi-platform infrastructure management, monitoring",
        fr: "Pipeline CI/CD automatisé : containerisation, gestion infrastructure multi-plateforme, monitoring",
      },
      {
        en: "Advanced authentication system: JWT, fine-grained roles, full access audit, GDPR compliance",
        fr: "Système d'authentification avancé : JWT, rôles granulaires, audit complet des accès, conformité RGPD",
      },
    ],
    technologies: ["PostgreSQL", "Railway", "Vercel", "JWT", "CI/CD"],
  },
  {
    role: { en: "Internship", fr: "Stage" },
    company: "CGI",
    startDate: { en: "March 2026", fr: "Mars 2026" },
    endDate: { en: "August 2026", fr: "Août 2026" },
    description: {
      en: "Internship at CGI. Confidential content, to be discussed in an interview.",
      fr: "Stage chez CGI. Contenu confidentiel, à détailler en entretien.",
    },
    achievements: [],
    technologies: [],
    note: {
      en: "Confidential content: details to be discussed in an interview",
      fr: "Contenu confidentiel : détails à discuter en entretien",
    },
  },
  {
    role: { en: "Machine Learning Intern", fr: "Stagiaire en Machine Learning" },
    company: "ALTEN",
    startDate: { en: "January 2026", fr: "Janvier 2026" },
    endDate: { en: "March 2026", fr: "Mars 2026" },
    description: {
      en: "Contributed to a project on intelligent processing of unstructured data with OCR models.",
      fr: "Participation à un projet de traitement intelligent de données non structurées via des modèles d'OCR.",
    },
    achievements: [
      {
        en: "Automatic extraction and structuring of unstructured information with OCR models",
        fr: "Extraction et structuration automatique d'informations non structurées via des modèles d'OCR",
      },
      {
        en: "Analysis of the results and improvement of their reliability",
        fr: "Analyse et fiabilisation des résultats",
      },
    ],
    technologies: ["OCR", "Machine Learning"],
  },
  {
    role: { en: "Software Development Intern", fr: "Stagiaire en développement" },
    company: "BRIV SOLUTIONS",
    startDate: { en: "June 2025", fr: "Juin 2025" },
    endDate: { en: "August 2025", fr: "Août 2025" },
    description: {
      en: "Built a B2B application to manage stock, payroll, and more than 9,000 Moroccan medicines and suppliers.",
      fr: "Création d'une application B2B pour la gestion des stocks, des salaires, et de plus de 9000 médicaments et fournisseurs marocains.",
    },
    achievements: [
      {
        en: "B2B application to manage stock, payroll, and more than 9,000 Moroccan medicines and suppliers",
        fr: "Application B2B de gestion des stocks, salaires, et plus de 9000 médicaments et fournisseurs marocains",
      },
    ],
    technologies: [],
  },
  {
    role: { en: "Software Development Intern", fr: "Stagiaire en développement" },
    company: { en: "MINISTRY OF HEALTH", fr: "MINISTÈRE DE LA SANTÉ" },
    startDate: { en: "July 2024", fr: "Juillet 2024" },
    endDate: { en: "August 2024", fr: "Août 2024" },
    description: {
      en: "Developed an online medical appointment management application.",
      fr: "Développement d'une application de gestion des rendez-vous médicaux en ligne.",
    },
    achievements: [
      {
        en: "Developed an online medical appointment management application",
        fr: "Développement d'une application de gestion des rendez-vous médicaux en ligne",
      },
    ],
    technologies: [],
  },
];
