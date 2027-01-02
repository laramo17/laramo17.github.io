import { profile } from "./profile";

const { name } = profile;
const ofName = /^[aeiouyhéèê]/i.test(name) ? `d'${name}` : `de ${name}`;

// Les réponses sont générées automatiquement à partir des autres fichiers de src/data.
export const chatbot = {
  name: { en: `${name}'s assistant`, fr: `L'assistant ${ofName}` },
  teaser: { en: `A question about ${name}?`, fr: `Une question sur ${name} ?` },
  welcome: {
    en: `Hello! I answer your questions about ${name}: experience, projects, skills, availability or mobility. Pick a suggestion or write your question.`,
    fr: `Bonjour ! Je réponds à vos questions sur ${name} : parcours, projets, compétences, disponibilité ou mobilité. Choisissez une suggestion ou écrivez votre question.`,
  },
  suggestions: {
    en: [
      `Who is ${name}?`,
      `What is ${name} looking for?`,
      "What is his experience?",
      "His AI / ML projects?",
      "Where can he work?",
      `How can I contact ${name}?`,
    ],
    fr: [
      `Qui est ${name} ?`,
      `Que recherche ${name} ?`,
      "Quel est son parcours ?",
      "Ses projets IA / ML ?",
      "Quelle est sa mobilité ?",
      `Comment contacter ${name} ?`,
    ],
  },
};
