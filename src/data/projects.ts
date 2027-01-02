import type { ProjectData } from "./types";

// Données statiques générées à partir de l'API GitHub (voir `npm run sync:github`).
// Modifie ce fichier directement pour ajuster une description, une catégorie ou l'ordre.
export const projects: ProjectData[] = [
  {
    title: {
      en: "High-availability PostgreSQL on Kubernetes",
      fr: "PostgreSQL haute disponibilité sur Kubernetes",
    },
    description: {
      en: "A database that survives failures: 5 failures triggered and measured automatically. After losing the main server, the service is back in under 20 seconds, without losing any confirmed write.",
      fr: "Base de données qui résiste aux pannes : 5 pannes provoquées et mesurées automatiquement. Après la perte du serveur principal, le service reprend en moins de 20 secondes, sans perdre d'écriture confirmée.",
    },
    category: "dev",
    technologies: ["Kubernetes", "PostgreSQL", "Ansible", "Chaos Mesh", "GitHub Actions"],
    githubUrl: "https://github.com/laramo17/kubernetes_portfolio",
    featured: true,
  },
  {
    title: "Medi_MA",
    description: {
      en: "Management SaaS for Moroccan pharmacies: tracks stock, orders and suppliers for more than 9,000 medicines.",
      fr: "SaaS de gestion pour pharmacies marocaines : suivi des stocks, des commandes et des fournisseurs pour plus de 9000 médicaments.",
    },
    category: "dev",
    technologies: ["Spring Boot", "React", "MySQL"],
    githubUrl: "https://github.com/laramo17/Medi_MA",
    featured: true,
  },
  {
    title: "Jobby",
    description: {
      en: "Job offer management portal: applications, internal messaging and role-based authentication (employer / candidate).",
      fr: "Portail de gestion des offres d'emploi : candidatures, messagerie interne et authentification par rôles (employeur / candidat).",
    },
    category: "dev",
    technologies: ["Java", "Spring Boot", "Spring Security"],
    githubUrl: "https://github.com/laramo17/Jobby",
    featured: true,
  },
  {
    title: "Piver Events",
    description: {
      en: "Platform that tracks the events of a food delivery order (creation, payment, delivery), exposed through a REST API.",
      fr: "Plateforme de suivi des événements d'une commande (création, paiement, livraison) pour un contexte de livraison de repas, exposée via une API REST.",
    },
    category: "dev",
    technologies: ["FastAPI", "PostgreSQL", "React", "Docker"],
    githubUrl: "https://github.com/laramo17/piver",
    featured: true,
  },
  {
    title: "Stock-Management",
    description: {
      en: "Stock management web application built with Django.",
      fr: "Application web de gestion de stock développée avec Django.",
    },
    category: "dev",
    technologies: ["Django", "Python"],
    githubUrl: "https://github.com/laramo17/Stock-Management",
    featured: false,
  },
  {
    title: "Weather App",
    description: {
      en: "Weather application using the OpenWeatherMap API in real time.",
      fr: "Application météo consommant l'API OpenWeatherMap en temps réel.",
    },
    category: "dev",
    technologies: ["Angular", "TypeScript"],
    githubUrl: "https://github.com/laramo17/Weather-app-",
    featured: false,
  },
  {
    title: "TicTacTrip API Test",
    description: {
      en: "Text justification REST API (80 characters per line) with token authentication.",
      fr: "API REST de justification de texte (80 caractères par ligne) avec authentification par token.",
    },
    category: "dev",
    technologies: ["Node.js", "TypeScript"],
    githubUrl: "https://github.com/laramo17/ticctac-Apitest",
    featured: false,
  },
  {
    title: "Memes generator",
    description: {
      en: "Web application to create memes: image upload, text editing, gallery and sharing.",
      fr: "Application web pour créer des memes : envoi d'une image, ajout de texte, galerie et partage.",
    },
    category: "dev",
    technologies: ["Django", "Python", "Pillow"],
    githubUrl: "https://github.com/laramo17/django-project",
    featured: false,
  },
  {
    title: "SIEM Analytics",
    description: {
      en: "Log analyzer that detects suspicious behavior (failed logins, anomalies) through an API and a dashboard.",
      fr: "Analyseur de logs pour détecter des comportements suspects (échecs d'authentification, anomalies) via une API et un tableau de bord.",
    },
    category: "data",
    technologies: ["Node.js", "Express", "React", "MySQL", "Sequelize"],
    githubUrl: "https://github.com/laramo17/Siem-analytics",
    featured: true,
  },
  {
    title: {
      en: "Automation Project — Automotive Industry",
      fr: "Automation Project — Industrie Automobile",
    },
    description: {
      en: "Monitoring pipeline for a car production line: real-time anomaly detection (thresholds and statistics), alerting and web dashboard.",
      fr: "Pipeline de supervision d'une ligne de production automobile : détection d'anomalies (seuils et statistiques) en temps réel, alerting et dashboard web.",
    },
    category: "data",
    technologies: ["Python", "Pandas", "Streamlit"],
    githubUrl: "https://github.com/laramo17/Automation-project-in-the-automotive-industry",
    featured: true,
  },
  {
    title: { en: "Lung disease detection", fr: "Détection de maladies pulmonaires" },
    description: {
      en: "Medical image classification (chest X-rays) for assisted detection of lung diseases.",
      fr: "Classification d'images médicales (radiographies thoraciques) pour la détection assistée de pathologies pulmonaires.",
    },
    category: "ai-ml",
    technologies: ["Python", "Deep Learning", "Jupyter"],
    githubUrl: "https://github.com/laramo17/lung_disease_project",
    featured: true,
  },
  {
    title: { en: "Heart disease prediction", fr: "Prédiction de maladie cardiaque" },
    description: {
      en: "Model that predicts the risk of heart disease from clinical data.",
      fr: "Modèle prédictif du risque de maladie cardiaque à partir de données cliniques.",
    },
    category: "ai-ml",
    technologies: ["Python", "scikit-learn", "Jupyter"],
    githubUrl: "https://github.com/laramo17/Prediction_maladie_cardiaque",
    featured: false,
  },
];
