// Choices shown on the one-to-one English page. The lesson preview and the
// booking form read the same lists, so a choice made in one fills the other.
export const GOALS = ["Travail", "Entretien d'embauche", "Études", "Voyage", "Conversation"] as const;
export const LEVELS = ["Débutant", "Intermédiaire", "Avancé"] as const;
export const UNKNOWN_LEVEL = "Je ne sais pas";
export const OTHER_GOAL = "Autre besoin";

export type Goal = (typeof GOALS)[number];
export type Level = (typeof LEVELS)[number];

/** One example per goal and level: a sentence to say, and what the hour works on. */
export const EXAMPLES: Record<Goal, Record<Level, { say: string; work: string }>> = {
  Travail: {
    Débutant: {
      say: "Hello, my name is Awa. I work in the sales team.",
      work: "Vous présenter, dire votre métier et accueillir un client.",
    },
    Intermédiaire: {
      say: "Could we move the meeting to Thursday morning?",
      work: "Écrire un e-mail clair et proposer un rendez-vous.",
    },
    Avancé: {
      say: "I see your point, but the figures suggest otherwise.",
      work: "Défendre une idée en réunion et répondre aux objections.",
    },
  },
  "Entretien d'embauche": {
    Débutant: {
      say: "I am organised, and I learn quickly.",
      work: "Parler de vous et de vos qualités avec des phrases simples.",
    },
    Intermédiaire: {
      say: "In my last job, I managed a team of five people.",
      work: "Raconter votre expérience au passé, avec des exemples.",
    },
    Avancé: {
      say: "Let me walk you through a problem I solved last year.",
      work: "Répondre aux questions difficiles dans un entretien simulé.",
    },
  },
  Études: {
    Débutant: {
      say: "Can you repeat the question, please?",
      work: "Comprendre les consignes et participer en classe.",
    },
    Intermédiaire: {
      say: "The text explains why cities are growing so fast.",
      work: "Résumer un texte et prendre des notes en anglais.",
    },
    Avancé: {
      say: "This study challenges a widely held assumption.",
      work: "Structurer un exposé ou une lettre de motivation.",
    },
  },
  Voyage: {
    Débutant: {
      say: "How much is the taxi to the airport?",
      work: "Demander un prix, un chemin ou une chambre.",
    },
    Intermédiaire: {
      say: "I booked a room for two nights, but I can't find my reservation.",
      work: "Expliquer un problème et trouver une solution sur place.",
    },
    Avancé: {
      say: "Is there anywhere the locals would go instead?",
      work: "Discuter librement et comprendre différents accents.",
    },
  },
  Conversation: {
    Débutant: {
      say: "On Sundays, I cook for my family.",
      work: "Parler de votre quotidien sans traduire chaque mot.",
    },
    Intermédiaire: {
      say: "I used to be shy when I spoke English.",
      work: "Raconter un souvenir et relancer la discussion.",
    },
    Avancé: {
      say: "I changed my mind once I heard the whole story.",
      work: "Donner votre avis avec nuance, sur un sujet que vous choisissez.",
    },
  },
};
