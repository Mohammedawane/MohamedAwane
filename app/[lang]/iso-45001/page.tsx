import { notFound } from "next/navigation";
import { hasLocale } from "../dictionaries";
import PayButton from "@/app/Component/PayButton";
import Brand from "@/app/Component/Brand";
import IsoTrainingForm from "@/app/Component/IsoTrainingForm";

const PHONE_DISPLAY = "+212 788 521 630";
const WHATSAPP_URL =
  "https://wa.me/212788521630?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20la%20formation%20ISO%2045001.";
const EMAIL = "info@nexo-skills.com";

export async function generateMetadata() {
  return {
    title: "Formation ISO 45001:2018 en ligne avec certificat | Nexo Skills",
    description:
      "Maîtrisez les exigences de l'ISO 45001:2018 et la prévention des risques au travail. 3 jours en ligne les 9, 16 et 23 janvier 2027, certificat délivré par Eco Responsables. Première journée gratuite.",
    alternates: { canonical: "/fr/iso-45001" },
    openGraph: {
      title: "Formation ISO 45001:2018 : 1ʳᵉ journée gratuite",
      description:
        "Santé et sécurité au travail · 3 jours 100 % en ligne · Certificat après réussite de l'évaluation · 1450 DH.",
    },
  };
}

const INFOS = [
  { k: "Certificat", v: "Délivré par Eco Responsables" },
  { k: "Durée", v: "3 jours" },
  { k: "Dates", v: "9, 16 et 23 janvier 2027" },
  { k: "Lieu", v: "En ligne (Google Meet)" },
  { k: "Examen", v: "23 janvier 2027" },
  { k: "Formateur", v: "Expert du métier" },
  { k: "Prix", v: "1450 DH" },
];

const OIT_URL = "https://www.ilo.org/fr/themes-et-secteurs/securite-et-sante-au-travail";

const CHIFFRES = [
  { n: "2,93 millions", t: "de travailleurs meurent chaque année de causes liées au travail" },
  { n: "395 millions", t: "subissent chaque année un accident du travail non mortel" },
];

const AVANT_APRES = [
  { avant: "On réagit après l'accident", apres: "Vous identifiez les dangers avant qu'ils ne blessent" },
  { avant: "La sécurité repose sur une seule personne", apres: "Vous impliquez la direction et les travailleurs" },
  { avant: "On corrige, puis le problème revient", apres: "Vous traitez les causes des incidents" },
  { avant: "La norme semble abstraite", apres: "Vous reliez chaque exigence à une action concrète" },
];

const ETAPES = [
  { d: "Aujourd'hui", t: "Réservez votre place", x: "Remplissez le formulaire. C'est gratuit et sans engagement." },
  { d: "9 janvier, 10h00", t: "Essayez gratuitement", x: "Suivez toute la première journée sur Google Meet, puis décidez." },
  { d: "9, 16 et 23 janvier", t: "Formez-vous", x: "Trois samedis en ligne, depuis chez vous ou votre bureau." },
  { d: "23 janvier", t: "Passez l'évaluation", x: "En cas de réussite, Eco Responsables délivre votre certificat." },
];

const COMPETENCES = [
  { i: "⚠️", t: "Identifier les dangers et évaluer les risques" },
  { i: "🦺", t: "Choisir les bonnes mesures de prévention" },
  { i: "🚨", t: "Préparer la réponse aux situations d'urgence" },
  { i: "👷", t: "Faire participer les travailleurs" },
  { i: "📊", t: "Suivre les indicateurs de performance SST" },
  { i: "🔍", t: "Traiter les incidents et les non-conformités" },
];

const OBJECTIFS = [
  "Comprendre les principes et la structure de la norme ISO 45001:2018.",
  "Analyser et interpréter les différentes exigences de la norme.",
  "Comprendre le contexte de l'organisme et les attentes des parties intéressées.",
  "Identifier les dangers et évaluer les risques et opportunités liés à la SST.",
  "Définir les responsabilités et renforcer le leadership en santé et sécurité au travail.",
  "Comprendre les exigences de consultation et de participation des travailleurs.",
  "Maîtriser les exigences opérationnelles : changements, prestataires et situations d'urgence.",
  "Évaluer la conformité et les performances du système de management de la SST.",
  "Traiter les incidents et les non-conformités, et mettre en œuvre des actions correctives.",
  "Contribuer à la mise en place et à l'amélioration continue d'un SMSST conforme à l'ISO 45001:2018.",
];

const PROGRAMME = [
  {
    num: "01",
    title: "Fondamentaux et planification du SMSST",
    items: [
      "Introduction à la santé et à la sécurité au travail.",
      "Principes, objectifs et avantages de l'ISO 45001:2018.",
      "Structure harmonisée des normes de systèmes de management.",
      "Termes et définitions essentiels.",
      "Contexte de l'organisme.",
      "Besoins et attentes des travailleurs et des autres parties intéressées.",
      "Détermination du périmètre du SMSST.",
      "Leadership et engagement de la direction.",
      "Politique de santé et de sécurité au travail.",
      "Rôles, responsabilités et autorités.",
      "Consultation et participation des travailleurs.",
      "Identification des dangers.",
      "Évaluation des risques et des opportunités.",
      "Détermination des exigences légales et autres exigences.",
      "Définition des objectifs SST et planification des actions.",
    ],
  },
  {
    num: "02",
    title: "Mise en œuvre et maîtrise opérationnelle",
    items: [
      "Ressources nécessaires au fonctionnement du SMSST.",
      "Compétences, sensibilisation et communication.",
      "Création et maîtrise des informations documentées.",
      "Planification et maîtrise opérationnelles.",
      "Application de la hiérarchie des mesures de prévention.",
      "Élimination des dangers et réduction des risques SST.",
      "Gestion des changements.",
      "Gestion des achats, des prestataires externes et de l'externalisation.",
      "Préparation et réponse aux situations d'urgence.",
    ],
  },
  {
    num: "03",
    title: "Évaluation, amélioration et certification",
    items: [
      "Surveillance, mesure, analyse et évaluation des performances SST.",
      "Évaluation de la conformité aux exigences légales et autres exigences.",
      "Indicateurs de performance en santé et sécurité au travail.",
      "Audit interne du SMSST.",
      "Revue de direction.",
      "Gestion des incidents, des non-conformités et des actions correctives.",
      "Amélioration continue du système de management de la SST.",
    ],
  },
];

const PUBLIC = [
  "Étudiants et jeunes diplômés",
  "Responsables et animateurs QHSE",
  "Chargés de SST",
  "Auditeurs et consultants",
  "Managers",
  "Représentants des travailleurs",
];

const FAQ = [
  {
    q: "Comment fonctionne la première journée gratuite ?",
    a: "Vous assistez gratuitement à toute la journée du samedi 9 janvier 2027, de 10h00 à 16h30 (heure du Maroc), avec une pause de 12h30 à 14h00. Si la formation vous convient, vous confirmez votre inscription et réglez les frais pour suivre la suite.",
  },
  {
    q: "Comment se fait le paiement ?",
    a: "Par carte bancaire directement sur cette page (bouton « Payer par carte »), ou par transfert d'argent via les agences RIA ou MoneyGram : les coordonnées du bénéficiaire vous sont envoyées après votre inscription.",
  },
  {
    q: "Comment obtenir le certificat ?",
    a: "Le certificat est délivré par Eco Responsables après réussite de l'évaluation du 23 janvier 2027. Le processus de certification est communiqué aux inscrits avant le début de la formation.",
  },
  {
    q: "Je n'habite pas au Maroc. Puis-je participer ?",
    a: "Oui. Toute la formation se déroule à distance sur Google Meet. Les horaires sont indiqués à l'heure du Maroc : pensez à vérifier le décalage avec votre pays.",
  },
];

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500">
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="h-3 w-3">
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
    </span>
  );
}

export default async function Iso45001Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <main lang="fr" className="min-h-screen bg-white">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <Brand lang={lang} />
          <a href="#inscription" className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600">
            1ʳᵉ journée gratuite
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f2f52] via-[#1A4A7A] to-teal-700 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-icon.png" alt="" aria-hidden className="pointer-events-none absolute -right-24 -top-10 h-[130%] opacity-10" />
        <div className="relative mx-auto max-w-6xl px-5 py-14 md:py-20">
          <div className="mb-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wide">
              Première journée offerte
            </span>
            <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium backdrop-blur">100 % en ligne</span>
            <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium backdrop-blur">Janvier 2027</span>
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            Chaque accident évité commence par une personne formée.{" "}
            <span className="text-teal-300">Et si c&apos;était vous ?</span>
          </h1>
          <p className="mt-3 max-w-2xl text-lg font-medium text-teal-50 md:text-xl">
            Formation <strong className="whitespace-nowrap">ISO 45001:2018</strong> : maîtrisez les exigences du management
            de la santé et de la sécurité au travail (SMSST)
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">
            En 3 jours, apprenez à identifier les dangers, à évaluer les risques et à faire progresser la prévention
            dans votre organisation, avec un expert qui a formé des cadres de grandes entreprises au Maroc et à
            l&apos;international. <strong className="text-white">Assistez gratuitement à toute la première journée</strong>,
            puis décidez.
          </p>
          <p className="mt-4 text-sm font-semibold text-white">
            🎓 Certificat délivré par le cabinet Eco Responsables après réussite de l&apos;évaluation
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inscription" className="rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold shadow-lg transition hover:bg-amber-600">
              Réserver ma journée gratuite
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">
              Poser une question sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Chiffres OIT */}
      <section className="bg-[#0b2440] text-white">
        <div className="mx-auto max-w-6xl px-5 py-8 md:py-10">
          <div className="grid gap-6 sm:grid-cols-2">
            {CHIFFRES.map((c) => (
              <div key={c.n} className="border-l-4 border-amber-500 pl-4">
                <p className="text-3xl font-extrabold text-amber-400 md:text-4xl">{c.n}</p>
                <p className="mt-1 text-sm text-white/85 md:text-base">{c.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-white/60">
            Dans le monde. Source :{" "}
            <a href={OIT_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
              Organisation internationale du Travail, 2023
            </a>
          </p>
        </div>
      </section>

      {/* Key facts */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 py-6 sm:grid-cols-4 lg:grid-cols-7">
          {INFOS.map((i) => (
            <div key={i.k} className="px-3 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{i.k}</p>
              <p className="mt-1 text-sm font-bold text-gray-900">{i.v}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Left column */}
          <div className="min-w-0">
            {/* Free session callout */}
            <div className="mb-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-8">
              <h2 className="mb-2 text-xl font-bold text-gray-900">🎁 La première journée est gratuite</h2>
              <p className="text-sm leading-relaxed text-gray-700">
                Jugez par vous-même. Assistez <strong>gratuitement</strong> à toute la journée du{" "}
                <strong>samedi 9 janvier 2027, de 10h00 à 16h30 (heure du Maroc)</strong>. Si la formation vous convient,
                vous confirmez votre inscription pour la suite.
              </p>
            </div>

            {/* Formateur */}
            <div className="mb-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Votre formateur</p>
              <h2 className="mt-2 text-xl font-bold text-gray-900 md:text-2xl">
                Apprenez avec un expert qui forme les cadres de grandes entreprises
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700 md:text-base">
                Expert du métier, votre formateur a accompagné des cadres supérieurs de grandes entreprises, au Maroc et à
                l&apos;international. Il met maintenant cette expérience à votre service.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {["Une expertise métier", "Des cadres supérieurs formés", "Une expérience au Maroc et à l'international"].map((a) => (
                  <li key={a} className="flex items-start gap-3 rounded-xl bg-teal-50 p-4">
                    <Check /><span className="text-sm font-semibold text-teal-900">{a}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-gray-700">
                Le meilleur moyen de le juger ? <a href="#inscription" className="font-bold text-teal-700 underline hover:text-teal-800">Assistez gratuitement à sa première journée</a>.
              </p>
            </div>

            {/* Avant / après */}
            <div className="mb-12">
              <h2 className="mb-5 text-2xl font-bold text-gray-900">Ce qui change avec l&apos;ISO 45001</h2>
              <div className="space-y-3">
                {AVANT_APRES.map((l) => (
                  <div key={l.avant} className="grid overflow-hidden rounded-xl border border-gray-200 sm:grid-cols-2">
                    <p className="bg-gray-50 p-4 text-sm text-gray-500">
                      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gray-500">Avant</span>
                      {l.avant}
                    </p>
                    <p className="bg-teal-50 p-4 text-sm font-semibold text-teal-900">
                      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-teal-700">Après</span>
                      {l.apres}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Compétences */}
            <div className="mb-12 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f2f52] to-[#1A4A7A] p-6 text-white md:p-8">
              <h2 className="text-2xl font-extrabold md:text-3xl">Ce que vous apprendrez à faire</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
                L&apos;ISO 45001 est la norme internationale des systèmes de management de la santé et de la sécurité au
                travail. Vous verrez comment passer de ses exigences aux actions sur le terrain.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {COMPETENCES.map((c) => (
                  <div key={c.t} className="rounded-xl bg-white/10 p-3 backdrop-blur">
                    <p className="text-xl" aria-hidden>{c.i}</p>
                    <p className="mt-1 text-sm font-semibold leading-snug">{c.t}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-white/90">
                En cas de réussite, vous obtenez un certificat à valoriser sur votre CV et votre profil LinkedIn.
              </p>
              <a href="#inscription" className="mt-6 inline-block rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold shadow-lg transition hover:bg-amber-600">
                Je réserve ma journée gratuite
              </a>
            </div>

            {/* Parcours */}
            <div className="mb-12">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Votre parcours en 4 étapes</h2>
              <ol className="space-y-6 border-l-2 border-teal-200 pl-6">
                {ETAPES.map((e, i) => (
                  <li key={e.t} className="relative">
                    <span className="absolute -left-[39px] flex h-7 w-7 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">{i + 1}</span>
                    <p className="text-xs font-bold uppercase tracking-wide text-teal-700">{e.d}</p>
                    <p className="mt-0.5 text-base font-bold text-gray-900">{e.t}</p>
                    <p className="text-sm text-gray-600">{e.x}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Public */}
            <div className="mb-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8">
              <h2 className="mb-5 text-xl font-bold text-gray-900">Cette formation est faite pour vous si vous êtes</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {PUBLIC.map((p) => (
                  <li key={p} className="flex items-start gap-3"><Check /><span className="text-sm text-gray-700">{p}</span></li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-gray-600">
                … ou toute personne souhaitant renforcer ses compétences en management de la santé et de la sécurité au travail.
              </p>
            </div>

            {/* Objectifs */}
            <div className="mb-12">
              <h2 className="mb-5 text-2xl font-bold text-gray-900">Objectifs de la formation</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {OBJECTIFS.map((o) => (
                  <li key={o} className="flex items-start gap-3"><Check /><span className="text-sm text-gray-700">{o}</span></li>
                ))}
              </ul>
            </div>

            {/* Programme */}
            <div className="mb-12">
              <h2 className="mb-5 text-2xl font-bold text-gray-900">Programme de la formation</h2>
              <div className="space-y-3">
                {PROGRAMME.map((m, idx) => (
                  <details key={m.num} open={idx === 0} className="group rounded-xl border border-gray-200 bg-white shadow-sm open:border-teal-200">
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1A4A7A] text-sm font-bold text-white">{m.num}</span>
                      <h3 className="flex-1 text-sm font-bold text-gray-900 md:text-base">{m.title}</h3>
                      <span className="text-gray-400 transition group-open:rotate-45">＋</span>
                    </summary>
                    <div className="px-5 pb-5">
                      <ul className="space-y-2 border-t border-gray-100 pt-4">
                        {m.items.map((it) => (
                          <li key={it} className="flex gap-2 text-sm text-gray-700"><span className="text-teal-600">•</span>{it}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Horaires */}
            <div className="mb-12">
              <h2 className="mb-1 text-2xl font-bold text-gray-900">Horaires de chaque journée</h2>
              <p className="mb-5 text-sm text-gray-600">Les samedis 9, 16 et 23 janvier 2027, à l&apos;heure du Maroc.</p>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { t: "Matin", h: "10h00 – 12h30" },
                  { t: "Pause déjeuner", h: "12h30 – 14h00" },
                  { t: "Après-midi", h: "14h00 – 16h30" },
                ].map((s) => (
                  <div key={s.t} className="rounded-xl border border-gray-200 p-3 sm:p-5">
                    <div className="mb-3 h-1 w-8 rounded-full bg-teal-500" />
                    <p className="text-sm font-bold text-gray-900">{s.t}</p>
                    <p className="text-sm text-gray-600">{s.h}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tarif & paiement */}
            <div className="mb-12 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 p-6">
                <h2 className="mb-3 text-lg font-bold text-gray-900">Coût de la formation</h2>
                <p className="text-3xl font-extrabold text-[#1A4A7A]">1450 DH</p>
                <ul className="mt-3 space-y-1 text-sm text-gray-600">
                  <li>≈ 87 500 francs CFA (XOF)</li>
                  <li>≈ 344 000 francs congolais (CDF)</li>
                  <li>≈ 1 317 000 francs guinéens (GNF)</li>
                </ul>
              </div>
              <div id="paiement" className="scroll-mt-24 rounded-2xl border border-gray-200 p-6">
                <h2 className="mb-3 text-lg font-bold text-gray-900">Paiement</h2>
                <p className="text-sm leading-relaxed text-gray-700">
                  Payez en ligne par <strong>carte bancaire</strong> (Visa, Mastercard), en toute sécurité avec Stripe.
                </p>
                <PayButton course="iso-45001" />
                <p className="mt-4 text-sm leading-relaxed text-gray-700">
                  Ou par transfert d&apos;argent via les agences <strong>RIA</strong> ou <strong>MoneyGram</strong> : les
                  coordonnées vous sont communiquées après votre inscription.
                </p>
              </div>
            </div>

            {/* Certification & partenariat */}
            <div className="mb-12 rounded-2xl border border-teal-200 bg-teal-50 p-6 md:p-8">
              <h2 className="mb-3 text-xl font-bold text-gray-900">📜 Un certificat qui atteste de vos compétences</h2>
              <p className="mb-3 text-sm leading-relaxed text-gray-700">
                Nexo Skills organise cette formation avec le cabinet <strong>Eco Responsables</strong>, qui délivre le
                certificat aux participants ayant réussi l&apos;évaluation du <strong>23 janvier 2027</strong>.
              </p>
              <p className="mb-3 text-sm leading-relaxed text-gray-700">
                Ajoutez-le à votre CV et à votre profil LinkedIn : c&apos;est un atout pour valoriser votre expertise, viser de
                nouvelles responsabilités et saisir de nouvelles opportunités professionnelles.
              </p>
              <p className="text-sm leading-relaxed text-gray-700">
                Le processus de certification est communiqué aux personnes inscrites avant le début de la formation.
              </p>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="mb-5 text-2xl font-bold text-gray-900">Questions fréquentes</h2>
              <div className="space-y-3">
                {FAQ.map((f) => (
                  <details key={f.q} className="rounded-xl border border-gray-200 p-5">
                    <summary className="cursor-pointer text-sm font-bold text-gray-900">{f.q}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#0f2f52] to-teal-700 p-6 text-center text-white md:p-8">
                <p className="text-xl font-extrabold md:text-2xl">Votre première journée vous attend</p>
                <p className="mt-2 text-sm text-white/85">Samedi 9 janvier 2027, de 10h00 à 16h30 (heure du Maroc). Gratuit et sans engagement.</p>
                <a href="#inscription" className="mt-5 inline-block rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold shadow-lg transition hover:bg-amber-600">
                  Réserver ma journée gratuite
                </a>
              </div>
              <div className="mt-6 rounded-xl border border-gray-200 p-5 text-sm text-gray-600">
                <p className="font-semibold text-gray-900">Une autre question ?</p>
                <p className="mt-2">📲 <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-teal-700 hover:underline">{PHONE_DISPLAY}</a> (WhatsApp)</p>
                <p>📧 <a href={`mailto:${EMAIL}`} className="inline-block py-1 text-teal-700 hover:underline">{EMAIL}</a></p>
              </div>
            </div>
          </div>

          {/* Right column: form */}
          <div
            id="inscription"
            className="order-first scroll-mt-20 lg:order-none lg:sticky lg:top-[72px] lg:max-h-[calc(100vh-88px)] lg:self-start lg:overflow-y-auto"
          >
            <IsoTrainingForm course="iso-45001" name="ISO 45001" session="journée" />
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-200 bg-white px-6 py-8 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Nexo Skills ·{" "}
          <a href={`mailto:${EMAIL}`} className="hover:text-teal-700">{EMAIL}</a> · {PHONE_DISPLAY}
        </p>
      </footer>
    </main>
  );
}
