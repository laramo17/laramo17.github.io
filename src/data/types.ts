import type { Lang, Localized, Text } from "../i18n";

export interface ProfileData {
  name: string;
  title: Text;
  tagline: Text;
  availability: Text;
  mobility: Text;
  email: string;
  linkedin: string;
  github: string;
}

export interface ExperienceData {
  role: Text;
  company: Text;
  location?: Text;
  startDate: Text;
  endDate: Text;
  description: Text;
  achievements: Text[];
  technologies: string[];
  note?: Text;
}

export type ProjectCategory = "dev" | "data" | "ai-ml";

export interface ProjectData {
  title: Text;
  description: Text;
  category: ProjectCategory;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  image?: string;
  featured: boolean;
}

export interface SkillGroupData {
  category: Text;
  skills: Text[];
}

export interface EducationData {
  degree: Text;
  institution: string;
  startDate: Text;
  endDate: Text;
  description?: Text;
}

// Versions dans une seule langue, utilisées par les composants
export type Profile = Localized<ProfileData>;
export type Experience = Localized<ExperienceData>;
export type Project = Localized<ProjectData>;
export type SkillGroup = Localized<SkillGroupData>;
export type Education = Localized<EducationData>;

export interface ChatbotKnowledge {
  lang: Lang;
  profile: Profile;
  experiences: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  welcome: string;
}
