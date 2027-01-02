import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale } from "../dictionaries";
import Brand from "@/app/Component/Brand";
import { notifyOnce, paidSession } from "@/app/lib/payment-notify";

export const metadata: Metadata = {
  title: "Paiement reçu | Nexo Skills",
  robots: { index: false, follow: false },
};

export default async function PaymentDonePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { session_id = "", erreur } = await searchParams;
  const result = await paidSession(session_id);
  if (result) {
    try {
      await notifyOnce(result.session, result.paid);
    } catch (err) {
      console.error("[paiement] notification:", err instanceof Error ? err.message : err);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-2xl px-5 py-3">
          <Brand lang={lang} />
        </div>
      </header>
      <div className="mx-auto max-w-2xl px-5 py-12">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          {result ? (
            <div role="status">
              <h1 className="text-2xl font-bold text-gray-900">Merci, votre paiement est bien reçu ✓</h1>
              <p className="mt-3 text-gray-700">
                Votre paiement de <strong>{result.paid.amount}</strong> pour la formation{" "}
                <strong>{result.paid.title}</strong> est confirmé.
              </p>
              <p className="mt-3 text-gray-700">
                Un email de confirmation vous est envoyé{result.paid.email ? <> à <strong>{result.paid.email}</strong></> : null}.
              </p>
            </div>
          ) : erreur ? (
            <>
              <h1 className="text-2xl font-bold text-gray-900">Paiement momentanément indisponible</h1>
              <p className="mt-3 text-gray-700">
                Le paiement par carte n&apos;a pas pu démarrer. Réessayez dans quelques minutes, ou écrivez-nous sur
                WhatsApp pour payer autrement.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900">Paiement non trouvé</h1>
              <p className="mt-3 text-gray-700">
                Nous ne trouvons pas de paiement terminé pour ce lien. Si votre carte a été débitée, écrivez-nous sur
                WhatsApp, nous vérifions tout de suite.
              </p>
            </>
          )}
          <a
            href="https://wa.me/212788521630"
            className="mt-6 inline-block rounded-lg border-2 border-[#1A4A7A] px-5 py-3 font-semibold text-[#1A4A7A] hover:bg-gray-50"
          >
            Une question ? WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
