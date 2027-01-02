import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale } from "../../dictionaries";
import Brand from "@/app/Component/Brand";
import PayButton from "@/app/Component/PayButton";

// Payment page sent by email after the free first session. Not listed on the
// site: participants reach it from the link in that email.

const PAGES: Record<string, { title: string; first: string; next: string[]; exam: string; label: string; price: string; equivalents: string }> = {
  "iso-22000": {
    title: "Lead Implementer ISO 22000:2018",
    first: "première séance",
    next: ["Dimanche 10 janvier 2027 : jour 2", "Dimanche 17 janvier 2027 : jour 3"],
    exam: "Dimanche 24 janvier 2027 : examen de certification",
    label: "1 450 DH",
    price: "1450 DH",
    equivalents: "≈ 87 500 XOF · ≈ 344 000 CDF · ≈ 1 317 000 GNF",
  },
  "iso-45001": {
    title: "ISO 45001:2018",
    first: "première journée",
    next: ["Samedi 16 janvier 2027 : jour 2", "Samedi 23 janvier 2027 : jour 3"],
    exam: "Samedi 23 janvier 2027 : évaluation de fin de formation",
    label: "1 450 DH",
    price: "1450 DH",
    equivalents: "≈ 87 500 XOF · ≈ 344 000 CDF · ≈ 1 317 000 GNF",
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((course) => ({ lang: "fr", course }));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }): Promise<Metadata> {
  const { course } = await params;
  const p = Object.hasOwn(PAGES, course) ? PAGES[course] : null;
  return {
    title: p ? `Continuer la formation ${p.title} | Nexo Skills` : "Paiement | Nexo Skills",
    robots: { index: false, follow: false },
  };
}

export default async function PaymentPage({ params }: { params: Promise<{ lang: string; course: string }> }) {
  const { lang, course } = await params;
  if (!hasLocale(lang) || !Object.hasOwn(PAGES, course)) notFound();
  const p = PAGES[course];
  const whatsapp = `https://wa.me/212788521630?text=${encodeURIComponent(`Bonjour, je souhaite continuer la formation ${p.title} et payer par RIA ou MoneyGram.`)}`;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-2xl px-5 py-3">
          <Brand lang={lang} />
        </div>
      </header>
      <div className="mx-auto max-w-2xl px-5 py-10">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-teal-500 to-[#1A4A7A] px-6 py-6 text-white md:px-8">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-100">Merci d&apos;avoir suivi la {p.first}</p>
            <h1 className="mt-1 text-2xl font-extrabold leading-tight">Continuez la formation {p.title}</h1>
            <p className="mt-2 text-sm text-teal-50">
              Réglez votre formation pour garder votre place jusqu&apos;à la certification.
            </p>
          </div>

          <div className="p-6 md:p-8">
            <h2 className="font-bold text-gray-900">Vos prochaines dates</h2>
            <ul className="mt-2 space-y-1 text-sm text-gray-700">
              {p.next.map((d) => (
                <li key={d}>• {d}</li>
              ))}
              <li>• {p.exam}</li>
            </ul>
            <p className="mt-2 text-sm text-gray-600">En ligne sur Google Meet, de 10h00 à 16h30 (heure du Maroc).</p>

            <div className="mt-6 rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-600">Coût de la formation</p>
              <p className="text-3xl font-extrabold text-[#1A4A7A]">{p.price}</p>
              <p className="mt-1 text-xs text-gray-500">{p.equivalents}</p>
            </div>

            <h2 className="mt-6 font-bold text-gray-900">Payer par carte bancaire</h2>
            <p className="mt-1 text-sm text-gray-700">Visa ou Mastercard, paiement sécurisé par Stripe. Votre place est confirmée tout de suite.</p>
            <PayButton course={course} label={p.label} />

            <div className="mt-6 border-t border-gray-100 pt-5">
              <h2 className="font-bold text-gray-900">Pas de carte ?</h2>
              <p className="mt-1 text-sm text-gray-700">
                Payez par <strong>RIA</strong> ou <strong>MoneyGram</strong> : écrivez-nous sur WhatsApp et nous vous
                envoyons les instructions.
              </p>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg border-2 border-green-600 px-5 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-50"
              >
                Payer par RIA ou MoneyGram (WhatsApp)
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
