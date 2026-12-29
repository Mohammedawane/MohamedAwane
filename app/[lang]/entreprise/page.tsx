import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale } from "../dictionaries";
import Navbar from "@/app/Component/Navbar";
import Footer from "@/app/Component/Footer";
import EnterpriseForm from "@/app/Component/EnterpriseForm";
import { FORMATIONS } from "@/app/data/formations";

const TITLE = "Formations QHSE en entreprise : ISO 22000, ISO 45001 et ISO 9001 | Nexo Skills";
const DESCRIPTION =
  "Formez vos équipes à la sécurité des aliments (ISO 22000), à la santé et sécurité au travail (ISO 45001) et à la qualité (ISO 9001). Formations en ligne, réponse sous 24 heures.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/fr/entreprise" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/fr/entreprise",
    siteName: "Nexo Skills",
    locale: "fr_FR",
    type: "website",
  },
};

export default async function EntreprisePage({ params }: PageProps<"/[lang]/entreprise">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <main className="min-h-screen bg-white">
      <Navbar lang={lang} />

      <section className="bg-gradient-to-br from-[#0f2f52] via-[#1A4A7A] to-teal-700 text-white">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-32 md:pb-20 md:pt-40">
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">Formez vos équipes au QHSE</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            Dites-nous combien de personnes vous souhaitez former et quels sont vos besoins. Nous vous recontactons
            sous 24 heures pour construire votre programme.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl px-5 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Formations disponibles</h2>
            <ul className="mt-5 divide-y divide-gray-200 border-y border-gray-200">
              {FORMATIONS.map((f) => (
                <li key={f.slug} className="py-6">
                  <h3 className="font-bold text-[#1A4A7A]">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{f.description}</p>
                  <a
                    href={`/${lang}/${f.slug}`}
                    className="mt-2 inline-block py-1 text-sm font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800"
                  >
                    Voir le programme {f.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-bold text-gray-900">Votre demande</h2>
            <EnterpriseForm />
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
