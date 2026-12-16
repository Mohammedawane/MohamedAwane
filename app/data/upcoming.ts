// QHSE trainings announced without a date yet. Each entry gets a page at
// /fr/<slug>. When a session opens, move the training to formations.ts.
export type UpcomingFormation = {
  slug: string;
  name: string;
  domain: string;
  title: string;
  description: string;
  modules: { title: string; description: string }[];
  audience: string[];
};

export const UPCOMING: UpcomingFormation[] = [
  {
    slug: "iso-9001",
    name: "ISO 9001",
    domain: "Qualité",
    title: "ISO 9001:2015 : management de la qualité",
    description:
      "Comprenez les exigences de la norme et apprenez à construire un système de management de la qualité utile au quotidien.",
    modules: [
      {
        title: "Contexte et leadership",
        description: "Analyser l'organisation et ses parties intéressées, puis définir le périmètre du système qualité.",
      },
      {
        title: "Planification et approche par les risques",
        description: "Raisonner en risques et opportunités, fixer des objectifs mesurables et construire des plans d'action.",
      },
      {
        title: "Support et réalisation",
        description: "Organiser les ressources, tenir une documentation utile et maîtriser les processus.",
      },
      {
        title: "Évaluation et amélioration continue",
        description: "Conduire les audits internes, mener la revue de direction et corriger les écarts.",
      },
    ],
    audience: [
      "Responsables qualité qui pilotent une démarche de certification",
      "Responsables d'opérations ou de processus",
      "Équipes qui préparent leur premier audit ISO 9001",
      "Consultants et auditeurs internes",
    ],
  },
  {
    slug: "auditeur-interne-iso-9001",
    name: "Auditeur interne ISO 9001",
    domain: "Audit qualité",
    title: "Auditeur interne ISO 9001",
    description:
      "Apprenez à planifier, conduire et clôturer un audit interne, et à rédiger des constats qui font progresser l'organisation.",
    modules: [
      {
        title: "ISO 9001 et contexte d'audit",
        description: "Connaître les exigences liées à l'audit interne, le rôle de l'auditeur et le programme d'audit.",
      },
      {
        title: "Préparation de l'audit",
        description: "Établir le plan d'audit et les check-lists, étudier les documents et informer l'audité.",
      },
      {
        title: "Conduite de l'audit",
        description: "Mener les entretiens, recueillir les preuves et qualifier les non-conformités.",
      },
      {
        title: "Restitution et rapport",
        description: "Animer la réunion de clôture, rédiger le rapport et suivre les actions correctives.",
      },
    ],
    audience: [
      "Membres d'une équipe qualité chargés d'audits internes",
      "Responsables du programme d'audit annuel",
      "Organisations qui préparent une certification ISO 9001",
      "Personnes formées à l'ISO 9001 qui veulent passer à la pratique",
    ],
  },
  {
    slug: "responsable-hse",
    name: "Responsable HSE",
    domain: "Hygiène, sécurité, environnement",
    title: "Responsable HSE",
    description:
      "Entraînez-vous sur les documents et les situations du métier : évaluation des risques, analyse de tâche, permis de travail et enquête d'incident.",
    modules: [
      {
        title: "Évaluation des risques (Risk Assessment)",
        description: "Identifier les dangers, évaluer les risques et classer les mesures de prévention par priorité.",
      },
      {
        title: "Analyse de la sécurité des tâches (JSA)",
        description: "Découper une tâche en étapes, repérer les risques de chacune et définir les mesures de maîtrise.",
      },
      {
        title: "Causerie sécurité et permis de travail",
        description: "Animer un Toolbox Talk et gérer un Permit to Work pour les travaux à risque.",
      },
      {
        title: "Enquête d'incident (Incident Investigation)",
        description: "Mener une enquête structurée, trouver les causes racines et rédiger un rapport.",
      },
    ],
    audience: [
      "Candidats à un poste de HSE Officer ou de coordinateur HSE",
      "Professionnels de la sécurité qui veulent structurer leurs pratiques",
      "Personnes en reconversion vers les métiers QHSE",
      "Encadrants sur chantier ou en industrie",
    ],
  },
];
