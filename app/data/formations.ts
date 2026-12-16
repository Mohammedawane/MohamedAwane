// The trainings on offer. Home page, menu, footer and sitemap all read this list:
// to add one, create its page in app/[lang]/<slug> and add an entry here.
export type Formation = {
  slug: string;
  /** Short name for the menu and the footer. */
  name: string;
  domain: string;
  title: string;
  description: string;
  topics: string[];
  dates: string;
  exam: string;
  price: string;
  free: string;
  cta: string;
};

export const FORMATIONS: Formation[] = [
  {
    slug: "iso-22000",
    name: "ISO 22000",
    domain: "Sécurité des aliments",
    title: "Lead Implementer ISO 22000:2018",
    description:
      "Apprenez à mettre en place un système de management de la sécurité des denrées alimentaires, de l'analyse des dangers à la préparation de l'audit.",
    topics: ["Démarche HACCP", "PRP, PRPO et CCP", "Audits internes et de certification"],
    dates: "3, 10 et 17 janvier 2027",
    exam: "24 janvier 2027",
    price: "1450 DH",
    free: "Première séance gratuite",
    cta: "Réserver ma séance gratuite",
  },
  {
    slug: "iso-45001",
    name: "ISO 45001",
    domain: "Santé et sécurité au travail",
    title: "ISO 45001:2018",
    description:
      "Apprenez à identifier les dangers, à évaluer les risques et à faire progresser la prévention des accidents dans votre organisation.",
    topics: ["Évaluation des risques", "Mesures de prévention", "Traitement des incidents"],
    dates: "9, 16 et 23 janvier 2027",
    exam: "23 janvier 2027",
    price: "1450 DH",
    free: "Première journée gratuite",
    cta: "Réserver ma journée gratuite",
  },
];
