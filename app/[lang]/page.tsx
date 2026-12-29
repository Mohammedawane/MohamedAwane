import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, hasLocale } from "./dictionaries";
import Navbar from "@/app/Component/Navbar";
import Footer from "@/app/Component/Footer";
import ContactForm from "@/app/Component/ContactForm";
import FormationCards from "@/app/Component/FormationCards";
import { UPCOMING } from "@/app/data/upcoming";

const WHATSAPP_URL =
  "https://wa.me/212788521630?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20formations%20QHSE.";

export const metadata: Metadata = {
  alternates: { canonical: "/fr" },
};

const ETAPES = [
  { t: "Réservez votre place", x: "Choisissez votre formation et remplissez le formulaire. Nous vous répondons sous 24 heures." },
  { t: "Confirmez votre place", x: "ISO 22000 et ISO 45001 : essayez gratuitement le premier cours, puis décidez. ISO 9001 : réglez les frais." },
  { t: "Suivez la formation", x: "Deux ou trois jours de cours en ligne, depuis chez vous ou votre bureau." },
  { t: "Passez l'examen", x: "En cas de réussite, le cabinet Eco Responsables délivre votre certificat." },
];

const PUBLIC = [
  "Responsables et animateurs QHSE",
  "Responsables qualité et production",
  "Chargés de santé et sécurité au travail",
  "Auditeurs et consultants",
  "Managers",
  "Étudiants et jeunes diplômés",
];

const FAQ = [
  {
    q: "Le premier cours est-il vraiment gratuit ?",
    a: "Oui. Pour l'ISO 22000, vous assistez gratuitement à la première séance du 3 janvier 2027, de 10h00 à 12h30. Pour l'ISO 45001, toute la journée du 9 janvier 2027 est gratuite, de 10h00 à 16h30. Les horaires sont à l'heure du Maroc. La formation ISO 9001:2026 n'a pas de séance gratuite.",
  },
  {
    q: "Je n'habite pas au Maroc. Puis-je participer ?",
    a: "Oui. Les formations se déroulent à distance sur Google Meet. Il vous faut un ordinateur, une tablette ou un téléphone, et une connexion internet.",
  },
  {
    q: "Comment se fait le paiement ?",
    a: "Par transfert d'argent via les agences RIA ou MoneyGram. Les coordonnées du bénéficiaire vous sont envoyées après votre inscription.",
  },
  {
    q: "Qui délivre le certificat ?",
    a: "Le cabinet Eco Responsables, après réussite de l'examen.",
  },
];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <main className="min-h-screen bg-white">
      <Navbar lang={lang} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f2f52] via-[#1A4A7A] to-teal-700 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-icon.png" alt="" aria-hidden className="pointer-events-none absolute -right-24 -top-10 h-[130%] opacity-10" />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-32 md:pb-24 md:pt-40">
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            Formez-vous au QHSE <span className="text-teal-300">et faites reconnaître vos compétences</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            Nos formations ISO 22000, ISO 45001 et ISO 9001 se suivent en direct, en ligne, avec des formateurs experts
            du métier. Pour l&apos;ISO 22000 et l&apos;ISO 45001, le premier cours est gratuit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#formations" className="rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold shadow-lg transition hover:bg-amber-600">
              Choisir ma formation
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">
              Poser une question sur WhatsApp
            </a>
          </div>
          <p className="mt-8 text-sm text-white/90">
            Certificat délivré par le cabinet Eco Responsables après réussite de l&apos;examen
          </p>
        </div>
      </section>

      {/* Formations */}
      <section id="formations" className="scroll-mt-16 bg-gray-50 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-bold text-gray-900 md:text-4xl">Nos formations QHSE</h2>
          <p className="mb-8 mt-3 max-w-2xl text-gray-600">Inscriptions ouvertes pour les sessions de janvier 2027.</p>
          <FormationCards lang={lang} />

          <h2 id="prochainement" className="mt-14 scroll-mt-24 text-xl font-bold text-gray-900 md:text-2xl">Prochainement</h2>
          <p className="mb-6 mt-2 text-gray-600">Laissez vos coordonnées, nous vous écrirons dès l&apos;ouverture.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {UPCOMING.map((f) => (
              <article key={f.slug} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-sm font-medium text-teal-700">{f.domain}</p>
                <h3 className="mt-1 text-lg font-bold text-gray-900">{f.name}</h3>
                <p className="mb-5 mt-3 text-sm leading-relaxed text-gray-700">{f.description}</p>
                <div className="mt-auto space-y-2 text-center">
                  <a
                    href={`/${lang}/${f.slug}#prevenir`}
                    aria-label={`Me prévenir à l'ouverture : ${f.name}`}
                    className="block rounded-lg border-2 border-[#1A4A7A] px-4 py-3 text-sm font-bold text-[#1A4A7A] transition hover:bg-[#1A4A7A] hover:text-white"
                  >
                    Me prévenir à l&apos;ouverture
                  </a>
                  <a
                    href={`/${lang}/${f.slug}`}
                    aria-label={`Voir le programme ${f.name}`}
                    className="block rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    Voir le programme
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-8 text-2xl font-bold text-gray-900 md:text-4xl">Comment ça se passe</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ETAPES.map((e, i) => (
              <li key={e.t} className="border-t-4 border-teal-500 pt-4">
                <p className="text-2xl font-extrabold text-teal-700">{i + 1}</p>
                <h3 className="mt-1 font-bold text-gray-900">{e.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{e.x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Public */}
      <section className="bg-[#0b2440] py-14 text-white md:py-20">
        <div className="mx-auto grid max-w-6xl px-5 gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold md:text-4xl">À qui s&apos;adressent nos formations ?</h2>
            <p className="mt-4 leading-relaxed text-white/85">
              À ceux qui travaillent déjà dans la qualité, l&apos;hygiène, la sécurité ou l&apos;environnement, et à ceux
              qui veulent y entrer.
            </p>
            <a href={`/${lang}/entreprise`} className="mt-5 inline-block py-1 font-semibold text-teal-300 underline underline-offset-4 hover:text-white">
              Former une équipe en entreprise
            </a>
          </div>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {PUBLIC.map((p) => (
              <li key={p} className="py-3">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="mb-8 text-2xl font-bold text-gray-900 md:text-4xl">Questions fréquentes</h2>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-2xl leading-none text-teal-600 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 leading-relaxed text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactForm t={dict.contactForm} />
      <Footer lang={lang} />
    </main>
  );
}
