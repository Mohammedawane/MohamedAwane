import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale } from "../dictionaries";
import Navbar from "@/app/Component/Navbar";
import Footer from "@/app/Component/Footer";
import NotifyForm from "@/app/Component/NotifyForm";
import { UPCOMING } from "@/app/data/upcoming";

// Pages for the trainings in upcoming.ts. Any other address is a 404.
export function generateStaticParams() {
  return UPCOMING.map((f) => ({ formation: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[formation]">): Promise<Metadata> {
  const { formation } = await params;
  const f = UPCOMING.find((u) => u.slug === formation);
  if (!f) return {};
  const title = `Formation ${f.title} (prochainement) | Nexo Skills`;
  return {
    title,
    description: f.description,
    alternates: { canonical: `/fr/${f.slug}` },
    openGraph: { title, description: f.description, url: `/fr/${f.slug}`, siteName: "Nexo Skills", locale: "fr_FR", type: "website" },
  };
}

export default async function UpcomingPage({ params }: PageProps<"/[lang]/[formation]">) {
  const { lang, formation } = await params;
  const f = UPCOMING.find((u) => u.slug === formation);
  if (!hasLocale(lang) || !f) notFound();

  return (
    <main className="min-h-screen bg-white">
      <Navbar lang={lang} />

      <section className="bg-gradient-to-br from-[#0f2f52] via-[#1A4A7A] to-teal-700 text-white">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-32 md:pb-20 md:pt-40">
          <p className="mb-5 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">Prochainement</p>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">{f.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">{f.description}</p>
          <a
            href="#prevenir"
            className="mt-8 inline-block rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold shadow-lg transition hover:bg-amber-600"
          >
            Me prévenir à l&apos;ouverture
          </a>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_380px]">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Au programme</h2>
            <ol className="mt-5 divide-y divide-gray-200 border-y border-gray-200">
              {f.modules.map((m, i) => (
                <li key={m.title} className="flex gap-5 py-5">
                  <span aria-hidden className="text-2xl font-extrabold text-teal-700">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{m.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-700">{m.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 text-2xl font-bold text-gray-900">À qui s&apos;adresse cette formation ?</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-gray-700 marker:text-teal-600">
              {f.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div id="prevenir" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <NotifyForm course={f.slug} name={f.name} />
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
