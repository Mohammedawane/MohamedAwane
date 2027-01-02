import { notFound } from "next/navigation";
import { hasLocale } from "../dictionaries";
import PayButton from "@/app/Component/PayButton";
import Brand from "@/app/Component/Brand";
import IsoTrainingForm from "@/app/Component/IsoTrainingForm";

const PHONE_DISPLAY = "+212 788 521 630";
const WHATSAPP_URL =
  "https://wa.me/212788521630?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20la%20formation%20ISO%2022000%20Lead%20Implementer.";
const EMAIL = "info@nexo-skills.com";

export async function generateMetadata() {
  return {
    title: "Lead Implementer ISO 22000:2018 — Formation certifiante en ligne | Nexo Skills",
    description:
      "Formation certifiante à distance Lead Implementer ISO 22000:2018 (SMSDA), en partenariat avec le cabinet Eco Responsables qui délivre le certificat. 3 jours en ligne les 3, 10 et 17 janvier 2027. Première séance gratuite.",
    alternates: { canonical: "/fr/iso-22000" },
    openGraph: {
      title: "Formation certifiante Lead Implementer ISO 22000:2018 — 1ʳᵉ séance gratuite",
      description:
        "3 jours 100 % en ligne · HACCP, PRP, PRPO, CCP · Examen de certification le 24 janvier 2027 · 1450 DH.",
    },
  };
}

const INFOS = [
  { k: "Certificat", v: "Délivré par Eco Responsables" },
  { k: "Durée", v: "3 jours" },
  { k: "Dates", v: "3, 10 et 17 janvier 2027" },
  { k: "Lieu", v: "En ligne (Google Meet)" },
  { k: "Examen", v: "24 janvier 2027" },
  { k: "Formateur", v: "16 ans d'expérience" },
  { k: "Prix", v: "1450 DH" },
];

const OBJECTIFS = [
  "Comprendre et interpréter les exigences de la norme ISO 22000:2018.",
  "Comprendre les principes du système de management de la sécurité des denrées alimentaires.",
  "Maîtriser les principes et les étapes de la démarche HACCP.",
  "Identifier et évaluer les dangers biologiques, chimiques, physiques et les allergènes.",
  "Déterminer les mesures de maîtrise appropriées, notamment les PRP, les PRPO et les CCP.",
  "Élaborer et mettre en œuvre un plan de maîtrise des dangers.",
  "Accompagner la mise en place, le déploiement et l'amélioration du SMSDA.",
  "Préparer l'organisme aux audits internes et aux audits de certification.",
];

const PROGRAMME = [
  {
    num: "01",
    title: "Introduction à ISO 22000:2018 et à la sécurité des denrées alimentaires",
    items: [
      "Objectifs, domaine d'application et principes de la norme.",
      "Notions essentielles de sécurité des denrées alimentaires.",
      "Présentation du système de management de la sécurité des denrées alimentaires.",
      "Approche processus et approche fondée sur les risques.",
      "Communication au sein de la chaîne alimentaire.",
      "Présentation de la structure et des chapitres de la norme.",
    ],
  },
  {
    num: "02",
    title: "Contexte, leadership, planification et support (chapitres 4 à 7)",
    items: [
      "Analyse du contexte de l'organisme et des parties intéressées.",
      "Définition du domaine d'application du SMSDA.",
      "Engagement de la direction, politique et responsabilités.",
      "Planification des objectifs et des actions face aux risques et opportunités.",
      "Ressources, compétences et sensibilisation du personnel.",
      "Communication interne et externe.",
      "Maîtrise des informations documentées.",
      "Prise en compte des enjeux liés au changement climatique, conformément à l'amendement 1:2024.",
    ],
  },
  {
    num: "03",
    title: "HACCP et maîtrise opérationnelle des dangers (chapitre 8)",
    items: [
      "Constitution de l'équipe chargée de la sécurité des denrées alimentaires.",
      "Description des produits, de leur utilisation prévue et des étapes de fabrication.",
      "Élaboration et vérification des diagrammes de flux.",
      "Identification des dangers biologiques, chimiques, physiques et des allergènes.",
      "Évaluation des dangers et détermination des mesures de maîtrise.",
      "Mise en place des programmes prérequis (PRP).",
      "Détermination des PRPO et des points critiques pour la maîtrise (CCP).",
      "Définition des critères d'action pour les PRPO et des limites critiques pour les CCP.",
      "Surveillance, corrections et actions correctives.",
      "Validation des mesures de maîtrise et vérification de leur efficacité.",
      "Documents et enregistrements liés au plan de maîtrise des dangers.",
      "Traçabilité des produits et gestion des situations d'urgence.",
      "Retrait et rappel des produits concernés.",
    ],
    note: "ISO 22000 intègre les principes HACCP dans son approche de maîtrise des dangers et prévoit notamment les PRP et le plan de maîtrise des dangers.",
  },
  {
    num: "04",
    title: "Évaluation des performances et amélioration (chapitres 9 et 10)",
    items: [
      "Surveillance, mesure, analyse et évaluation du SMSDA.",
      "Préparation et réalisation des audits internes.",
      "Revue de direction.",
      "Traitement des non-conformités.",
      "Mise en œuvre des corrections et des actions correctives.",
      "Amélioration continue du système de management.",
    ],
  },
];

const METIERS = [
  { i: "🛡️", t: "Responsable sécurité des aliments" },
  { i: "✅", t: "Responsable qualité / QHSE" },
  { i: "🔍", t: "Responsable HACCP" },
  { i: "💼", t: "Consultant ISO 22000" },
  { i: "📋", t: "Auditeur interne" },
  { i: "🎤", t: "Formateur en sécurité alimentaire" },
];

const SECTEURS = [
  "Industrie agroalimentaire",
  "Restauration & hôtellerie",
  "Grande distribution",
  "Export & logistique du froid",
  "Emballages alimentaires",
  "Cabinets de conseil",
];

const ATOUTS = [
  "Un certificat à valoriser sur votre CV et votre profil LinkedIn.",
  "Une norme internationale : vos compétences sont utiles au Maroc comme partout en Afrique et ailleurs.",
  "La possibilité d'exercer en freelance en accompagnant les entreprises vers la certification.",
  "Une base solide pour évoluer vers FSSC 22000 et les audits de certification.",
];

const PUBLIC = [
  "Responsables qualité et sécurité alimentaire",
  "Responsables QHSE",
  "Responsables de production",
  "Auditeurs et consultants",
  "Étudiants",
  "Professionnels de l'agroalimentaire",
];

const FAQ = [
  {
    q: "Comment fonctionne la première séance gratuite ?",
    a: "Vous assistez gratuitement à la première séance du 3 janvier 2027 (10h00 – 12h30). Vous découvrez le formateur, sa pédagogie et son expertise. Si la formation vous convient, vous confirmez votre inscription et réglez les frais pour suivre la suite.",
  },
  {
    q: "Comment se fait le paiement ?",
    a: "Par carte bancaire directement sur cette page (bouton « Payer par carte »), ou par transfert d'argent via les agences RIA ou MoneyGram : les coordonnées du bénéficiaire vous sont envoyées après votre inscription.",
  },
  {
    q: "Quels sont les prérequis ?",
    a: "Des notions de base en hygiène et sécurité alimentaire sont recommandées.",
  },
  {
    q: "Que se passe-t-il si je ne réussis pas l'examen ?",
    a: "Une session de rattrapage est prévue. Les participants n'ayant réussi ni l'examen initial ni le rattrapage reçoivent une attestation de formation.",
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

export default async function Iso22000Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <main lang="fr" className="min-h-screen bg-white">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <Brand lang={lang} />
          <a href="#inscription" className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600">
            1ʳᵉ séance gratuite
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
              Première séance offerte
            </span>
            <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium backdrop-blur">100 % en ligne</span>
            <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium backdrop-blur">Janvier 2027</span>
          </div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-lg border border-teal-300/40 bg-teal-400/10 px-3 py-1.5 text-sm font-bold text-teal-200">
            🎓 Formation certifiante — certificat délivré par le cabinet Eco Responsables
          </p>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            Lead Implementer <span className="text-teal-300">ISO 22000:2018</span>
          </h1>
          <p className="mt-3 max-w-2xl text-lg font-medium text-teal-50 md:text-xl">
            Système de Management de la Sécurité des Denrées Alimentaires (SMSDA)
          </p>
          <p className="mt-4 text-sm font-semibold text-white">
            🤝 <span className="font-normal text-white/80">En partenariat avec le cabinet</span>{" "}Eco Responsables
            <span className="font-normal text-white/80">{" "}— référence au Maroc en QHSE</span>
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">
            Obtenez une <strong className="text-white">certification</strong>{" "}sur la norme internationale de référence en
            sécurité des aliments — et ouvrez-vous les portes de l&apos;agroalimentaire, du conseil et de l&apos;audit.
            Formé par un expert qui cumule 16 ans d&apos;expérience terrain. Testez gratuitement la première séance avant de vous engager.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inscription" className="rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold shadow-lg transition hover:bg-amber-600">
              Réserver ma séance gratuite
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">
              Poser une question sur WhatsApp
            </a>
          </div>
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
              <h2 className="mb-2 text-xl font-bold text-gray-900">🎁 La première séance est gratuite</h2>
              <p className="text-sm leading-relaxed text-gray-700">
                Nous voulons que vous jugiez par vous-même. Assistez <strong>gratuitement</strong> à la première séance
                du <strong>dimanche 3 janvier 2027</strong>{" "}pour découvrir l&apos;expertise du formateur et sa
                méthode. Si vous êtes convaincu, vous confirmez votre inscription pour la suite de la formation.
              </p>
            </div>

            {/* Partenariat */}
            <div className="mb-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">🤝 Une formation en partenariat</p>
              <h2 className="mt-2 text-xl font-bold text-gray-900 md:text-2xl">Nexo Skills × Eco Responsables</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                Cette formation est organisée en collaboration avec le <strong>cabinet Eco Responsables</strong>, un cabinet
                très connu au Maroc pour son expertise dans le domaine <strong>QHSE</strong>{" "}(qualité, hygiène, sécurité,
                environnement). C&apos;est Eco Responsables qui <strong>délivre le certificat</strong>{" "}aux participants ayant
                réussi l&apos;examen.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm font-bold text-[#1A4A7A]">Nexo Skills</p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">Organisation de la formation en ligne, inscriptions et suivi des participants.</p>
                </div>
                <div className="rounded-xl bg-teal-50 p-4">
                  <p className="text-sm font-bold text-teal-800">Eco Responsables</p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">Expertise QHSE, examen et délivrance du certificat Lead Implementer.</p>
                </div>
              </div>
            </div>

            {/* Débouchés */}
            <div className="mb-12 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f2f52] to-[#1A4A7A] p-6 text-white md:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300">🎓 Formation certifiante</p>
              <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Une certification qui ouvre de nouveaux horizons</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
                ISO 22000 est la norme internationale de référence pour la sécurité des denrées alimentaires. Industriels,
                exportateurs et grands clients recherchent des profils capables de la mettre en œuvre. Avec le certificat
                Lead Implementer délivré par le cabinet Eco Responsables, vous prouvez que vous en êtes capable.
              </p>

              <h3 className="mt-7 text-sm font-bold uppercase tracking-wide text-teal-200">Les métiers qui s&apos;ouvrent à vous</h3>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {METIERS.map((m) => (
                  <div key={m.t} className="rounded-xl bg-white/10 p-3 backdrop-blur">
                    <p className="text-xl" aria-hidden>{m.i}</p>
                    <p className="mt-1 text-sm font-semibold leading-snug">{m.t}</p>
                  </div>
                ))}
              </div>

              <h3 className="mt-7 text-sm font-bold uppercase tracking-wide text-teal-200">Dans de nombreux secteurs</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {SECTEURS.map((s) => (
                  <span key={s} className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/90">{s}</span>
                ))}
              </div>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {ATOUTS.map((a) => (
                  <li key={a} className="flex items-start gap-3"><Check /><span className="text-sm text-white/90">{a}</span></li>
                ))}
              </ul>

              <a href="#inscription" className="mt-7 inline-block rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold shadow-lg transition hover:bg-amber-600">
                Je réserve ma séance gratuite
              </a>
            </div>

            {/* Horaires */}
            <div className="mb-12">
              <h2 className="mb-5 text-2xl font-bold text-gray-900">Horaires de chaque journée</h2>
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
                      {m.note && <p className="mt-4 rounded-lg bg-teal-50 p-3 text-xs italic text-teal-800">{m.note}</p>}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Public */}
            <div className="mb-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8">
              <h2 className="mb-5 text-xl font-bold text-gray-900">Public concerné</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {PUBLIC.map((p) => (
                  <li key={p} className="flex items-start gap-3"><Check /><span className="text-sm text-gray-700">{p}</span></li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-gray-600">
                … et toute personne souhaitant participer à la mise en place ou à l&apos;amélioration d&apos;un système de
                management de la sécurité des denrées alimentaires.
              </p>
              <p className="mt-3 text-sm text-gray-600"><strong>Prérequis :</strong> notions de base en hygiène et sécurité alimentaire.</p>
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
                <PayButton course="iso-22000" />
                <p className="mt-4 text-sm leading-relaxed text-gray-700">
                  Ou par transfert d&apos;argent via les agences <strong>RIA</strong> ou <strong>MoneyGram</strong> : les
                  coordonnées vous sont communiquées après votre inscription.
                </p>
              </div>
            </div>

            {/* Certification */}
            <div className="mb-12 rounded-2xl border border-teal-200 bg-teal-50 p-6 md:p-8">
              <h2 className="mb-3 text-xl font-bold text-gray-900">📜 Certification des apprenants</h2>
              <p className="mb-3 text-sm leading-relaxed text-gray-700">
                Le certificat Lead Implementer ISO 22000:2018 est <strong>délivré par le cabinet Eco Responsables</strong>,
                partenaire de cette formation.
              </p>
              <p className="text-sm leading-relaxed text-gray-700">
                Les exigences relatives à la certification des apprenants seront présentées aux participants intéressés avant le
                démarrage de la formation, conformément à la procédure de certification d&apos;Eco Responsables. Examen le{" "}
                <strong>24 janvier 2027</strong>. Les participants n&apos;ayant réussi ni l&apos;examen initial ni la session de
                rattrapage recevront une attestation de formation.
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
              <div className="mt-6 rounded-xl border border-gray-200 p-5 text-sm text-gray-600">
                <p className="font-semibold text-gray-900">Une autre question ?</p>
                <p className="mt-2">📲 <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-teal-700 hover:underline">{PHONE_DISPLAY}</a> (WhatsApp)</p>
                <p>📧 <a href={`mailto:${EMAIL}`} className="inline-block py-1 text-teal-700 hover:underline">{EMAIL}</a></p>
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div
            id="inscription"
            className="order-first scroll-mt-20 lg:order-none lg:sticky lg:top-[72px] lg:max-h-[calc(100vh-88px)] lg:self-start lg:overflow-y-auto"
          >
            <IsoTrainingForm course="iso-22000" name="ISO 22000" />
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-200 bg-white px-6 py-8 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Nexo Skills — Votre partenaire en formations continues et certifiantes ·{" "}
          <a href={`mailto:${EMAIL}`} className="hover:text-teal-700">{EMAIL}</a> · {PHONE_DISPLAY}
        </p>
      </footer>
    </main>
  );
}
