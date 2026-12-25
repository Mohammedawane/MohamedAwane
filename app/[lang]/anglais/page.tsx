import { notFound } from "next/navigation";
import { hasLocale } from "../dictionaries";
import Brand from "@/app/Component/Brand";
import { EnglishForm, EnglishProfile, LessonPreview } from "@/app/Component/EnglishLesson";

const PHONE_DISPLAY = "+212 788 521 630";
const EMAIL = "info@nexo-skills.com";
const WHATSAPP_URL =
  "https://wa.me/212788521630?text=" + encodeURIComponent("Bonjour, je souhaite des informations sur les cours d'anglais individuels.");

export async function generateMetadata() {
  const title = "Cours d'anglais individuel en ligne : 30 minutes gratuites | Nexo Skills";
  const description =
    "Des séances d'anglais centrées sur vous et vos objectifs : deux séances par semaine, une heure par séance, à votre niveau. Essayez 30 minutes gratuitement.";
  return {
    title,
    description,
    // Reached from the Facebook ad only: keep it out of search engines, and out
    // of the menu, home page, footer and sitemap.
    robots: { index: false, follow: false },
    openGraph: { title: "Cours d'anglais individuel : 30 minutes gratuites", description },
  };
}

const RHYTHM = [
  { v: "2 séances", k: "par semaine" },
  { v: "1 heure", k: "par séance" },
  { v: "30 min", k: "d'essai gratuit" },
];

const TRIAL = [
  { t: "Vous parlez de votre objectif", x: "Un poste à décrocher, des études, un voyage, ou l'envie de parler sans bloquer." },
  { t: "Nous situons votre niveau", x: "Une conversation simple, à votre rythme. Ce n'est pas un examen." },
  { t: "Vous recevez votre plan de départ", x: "Ce que vous travaillerez en premier, et le tarif. Vous décidez ensuite, librement." },
];

const ADAPTED = [
  { t: "Les horaires", x: "Vous suivez vos séances sur un créneau compatible avec votre travail, vos études et votre famille." },
  { t: "Le vocabulaire", x: "Vous apprenez les mots de votre métier, de vos études ou de votre projet." },
  { t: "Le rythme", x: "Vous prenez le temps sur ce qui bloque et passez vite sur ce que vous savez déjà." },
  { t: "Les exercices", x: "Vous vous entraînez sur vos vraies situations : un appel, un e-mail, un entretien, une présentation." },
  { t: "Le programme", x: "Votre objectif change ? Les séances suivantes changent aussi." },
];

const FAQ = [
  {
    q: "Je suis vraiment débutant. Est-ce pour moi ?",
    a: "Oui. Les séances partent de votre niveau, même si vous ne connaissez que quelques mots.",
  },
  {
    q: "De quoi ai-je besoin pour suivre les cours ?",
    a: "D'un téléphone ou d'un ordinateur avec un micro, et d'une connexion internet qui permet un appel vidéo.",
  },
  {
    q: "Quel est le rythme des cours ?",
    a: "Deux séances par semaine, d'une heure chacune, soit huit séances sur quatre semaines.",
  },
  {
    q: "Comment sont fixés les horaires ?",
    a: "Vous nous donnez vos disponibilités sur WhatsApp, et nous cherchons avec vous un créneau adapté à votre vie professionnelle et personnelle, à l'heure de votre pays.",
  },
  {
    q: "Combien coûtent les cours ?",
    a: "Le tarif vous est communiqué au plus tard pendant la séance gratuite, avant tout engagement. Vous pouvez aussi le demander sur WhatsApp.",
  },
  {
    q: "Suis-je obligé de continuer après la séance gratuite ?",
    a: "Non. Si le cours ne vous convient pas, vous vous arrêtez là et vous ne payez rien.",
  },
];

const cta = "inline-block rounded-lg bg-amber-400 px-6 py-4 text-base font-bold text-[#0f2f52] transition hover:bg-amber-300";
const h2 = "text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl";

export default async function EnglishPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <EnglishProfile>
      <main lang="fr" className="min-h-screen bg-white text-[#0f2f52]">
        <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
            <Brand lang={lang} />
            <a href="#inscription" className="rounded-lg bg-amber-400 px-4 py-3 text-sm font-bold transition hover:bg-amber-300">
              30 min gratuites
            </a>
          </div>
        </header>

        <section className="bg-[#0f2f52] text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:py-16 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                Des séances d&apos;anglais centrées sur vous et vos objectifs
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                Réussir un entretien, parler au travail, étudier ou voyager : en cours individuel et en ligne, chaque séance
                part de votre niveau et vous rapproche de votre but.
              </p>
              <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 sm:gap-6">
                {RHYTHM.map((i) => (
                  <div key={i.v} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-sm text-white/85 sm:text-base">{i.k}</dt>
                    <dd className="whitespace-nowrap text-xl font-extrabold text-teal-300 sm:text-3xl">{i.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-xl text-lg font-semibold">
                Un créneau horaire adapté à votre vie professionnelle et personnelle.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href="#inscription" className={cta}>Réserver ma séance gratuite</a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="py-3 text-base font-semibold underline underline-offset-4 hover:text-teal-200">
                  Poser une question sur WhatsApp
                </a>
              </div>
            </div>
            <LessonPreview />
          </div>
        </section>

        <section className="bg-teal-100">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <h2 className={h2}>Vos 30 minutes gratuites, étape par étape</h2>
              <ol className="mt-8 space-y-6">
                {TRIAL.map((s) => (
                  <li key={s.t} className="border-t-2 border-[#0f2f52] pt-4">
                    <h3 className="text-xl font-bold">{s.t}</h3>
                    <p className="mt-1 text-base leading-relaxed text-[#0f2f52]/85">{s.x}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div id="inscription" className="scroll-mt-24">
              <EnglishForm />
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className={h2}>Une heure pour vous, pas pour un groupe</h2>
              <p className="mt-4 text-base leading-relaxed text-gray-700">
                Vous parlez, vous posez vos questions et vous êtes corrigé tout au long de la séance. Dans un groupe de dix, une heure partagée à parts égales ne laisse que six minutes à chacun.
              </p>
              <div className="mt-8 space-y-6">
                <div>
                  <p className="flex justify-between text-base font-semibold"><span>Cours individuel</span><span>60 min</span></p>
                  <div className="mt-2 h-12 rounded-lg bg-teal-500" />
                </div>
                <div>
                  <p className="flex justify-between text-base font-semibold"><span>Groupe de dix</span><span>6 min</span></p>
                  <div className="mt-2 h-12 rounded-lg bg-gray-100"><div className="h-full w-[10%] rounded-lg bg-gray-400" /></div>
                </div>
              </div>
            </div>
            <div>
              <h2 className={h2}>Tout part de votre besoin</h2>
              <dl className="mt-6 divide-y divide-gray-200">
                {ADAPTED.map((a) => (
                  <div key={a.t} className="py-4 sm:grid sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="text-lg font-bold">{a.t}</dt>
                    <dd className="text-base leading-relaxed text-gray-700">{a.x}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="bg-gray-50">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <h2 className={h2}>Vos questions</h2>
              <p className="mt-4 text-base text-gray-700">
                Une autre question ? Écrivez-nous sur WhatsApp au{" "}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-semibold text-teal-800 underline">{PHONE_DISPLAY}</a>.
              </p>
            </div>
            <div className="divide-y divide-gray-300 border-y border-gray-300">
              {FAQ.map((f, i) => (
                <details key={f.q} open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold">
                    {f.q}
                    <span aria-hidden className="text-2xl font-normal text-teal-700 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 pr-8 text-base leading-relaxed text-gray-700">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0f2f52] text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-14">
            <h2 className={`${h2} max-w-2xl`}>Parlez-nous de votre objectif, les 30 premières minutes sont gratuites</h2>
            <a href="#inscription" className={cta}>Réserver ma séance gratuite</a>
          </div>
        </section>

        {/* Right padding keeps the text clear of the floating WhatsApp button. */}
        <footer className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-1 px-5 py-8 pr-24 text-sm text-gray-600">
          <span>© {new Date().getFullYear()} Nexo Skills</span>
          <a href={`mailto:${EMAIL}`} className="hover:text-teal-700">{EMAIL}</a>
          <a href={`/${lang}/legal/privacy`} className="hover:text-teal-700">Politique de confidentialité</a>
        </footer>
      </main>
    </EnglishProfile>
  );
}
