import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale } from "../dictionaries";
import Brand from "@/app/Component/Brand";
import ConfirmAnswer from "@/app/Component/ConfirmAnswer";
import { links, SESSIONS, validSignature } from "@/app/lib/confirmation";

export const metadata: Metadata = {
  title: "Confirmation de présence | Nexo Skills",
  robots: { index: false, follow: false },
};

export default async function ConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { c = "", e = "", s = "", r } = await searchParams;
  const valid = Object.hasOwn(SESSIONS, c) && validSignature(c, e, s);
  const l = valid ? links(c, e) : null;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-2xl px-5 py-3">
          <Brand lang={lang} />
        </div>
      </header>
      <div className="mx-auto max-w-2xl px-5 py-12">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          {valid && l ? (
            <ConfirmAnswer
              course={c}
              email={e}
              signature={s}
              answer={r === "non" ? "non" : "oui"}
              title={SESSIONS[c].title}
              firstDay={SESSIONS[c].firstDay}
              calendar={{ days: l.days, exam: l.exam, ics: l.ics }}
            />
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900">Ce lien ne fonctionne pas</h1>
              <p className="mt-3 text-gray-700">
                Il est peut-être incomplet. Répondez « OUI » à notre email, ou écrivez-nous sur{" "}
                <a href="https://wa.me/212788521630" className="font-semibold text-teal-700 underline">WhatsApp</a>.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
