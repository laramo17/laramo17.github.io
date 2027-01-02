import { getLang, localize } from "../i18n";
import { chatbot } from "./chatbot";
import { education } from "./education";
import { experiences } from "./experience";
import { profile } from "./profile";
import { projects } from "./projects";
import { skills } from "./skills";
import { ui } from "./ui";

// Tout le contenu du site dans la langue de la page : getContent(Astro.currentLocale)
export function getContent(locale: string | undefined) {
  const lang = getLang(locale);
  return {
    lang,
    ...localize({ chatbot, education, experiences, profile, projects, skills, t: ui }, lang),
  };
}
