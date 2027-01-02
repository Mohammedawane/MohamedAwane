"use client";

import { useState } from "react";
import { fbTrack } from "./FacebookPixel";
import PayButton from "./PayButton";

const COUNTRIES = [
  "Maroc", "Sénégal", "Côte d'Ivoire", "Mali", "Burkina Faso", "Guinée",
  "Cameroun", "RD Congo", "Congo-Brazzaville", "Bénin", "Togo", "Niger",
  "Gabon", "Mauritanie", "Tunisie", "Algérie", "Autre",
];

type Props = {
  /** Course id sent to /api/contact, e.g. "iso-22000". */
  course: string;
  /** Short name shown to visitors, e.g. "ISO 22000". */
  name: string;
  /** What the visitor gets for free: a half-day session or a full day. */
  session?: "séance" | "journée";
  /** Set for a training without a free session: the visitor signs up and pays. */
  paid?: { price: string; equivalents: string; payLabel?: string };
};

export default function IsoTrainingForm({ course, name, session = "séance", paid }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [who, setWho] = useState({ name: "", email: "" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const query = new URLSearchParams(window.location.search);
    const fromFacebook = query.has("fbclid") || /facebook|instagram|^(fb|ig)$/i.test(query.get("utm_source") ?? "");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          course,
          country: get("country"),
          source: fromFacebook ? "Facebook" : "Site web",
          message: `${paid ? `Inscription à la formation (${paid.price})` : `Réservation de la première ${session} gratuite`}\nPays : ${get("country")}`,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Une erreur est survenue. Réessayez.");
        return;
      }
      setWho({ name: get("name"), email: get("email") });
      setSent(true);
      fbTrack("Lead", { content_name: course, content_category: paid ? "inscription" : "seance-gratuite" });
    } catch {
      setError("Une erreur est survenue. Réessayez ou contactez-nous sur WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  // Paid training: the payment step follows the registration right away.
  if (sent && paid) {
    return (
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
        <div className="bg-gradient-to-r from-teal-500 to-[#1A4A7A] px-6 py-5 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-100">✓ Étape 1 : inscription reçue</p>
          <p className="mt-1 text-lg font-extrabold">Étape 2 : réglez votre formation</p>
          <p className="mt-1 text-sm text-teal-50">{paid.price} · votre place est confirmée à la réception du paiement</p>
        </div>
        <div className="p-6 lg:p-5">
          <p className="text-sm leading-relaxed text-gray-700">
            Payez maintenant par <strong>carte bancaire</strong> (Visa, Mastercard), en toute sécurité avec Stripe.
          </p>
          <PayButton course={course} label={paid.payLabel ?? paid.price} email={who.email} name={who.name} />
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="text-sm leading-relaxed text-gray-700">
              Pas de carte ? Payez par <strong>RIA</strong> ou <strong>MoneyGram</strong> : écrivez-nous sur WhatsApp et
              nous vous envoyons les instructions.
            </p>
            <a
              href={`https://wa.me/212788521630?text=${encodeURIComponent(`Bonjour, je viens de m'inscrire à la formation ${name} et je souhaite payer par RIA ou MoneyGram.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg border-2 border-green-600 px-5 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-50"
            >
              Payer par RIA ou MoneyGram (WhatsApp)
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-500">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="h-7 w-7">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-bold text-gray-900">{paid ? "Votre inscription est bien reçue !" : "Votre place est réservée !"}</h3>
        <p className="mb-6 text-sm leading-relaxed text-gray-600">
          Merci. Nous vous contactons sous 24 h sur WhatsApp pour {paid ? "vous envoyer les instructions de paiement et confirmer votre place" : `vous envoyer le lien de la première ${session} gratuite`}. Un e-mail de confirmation vient aussi de vous être envoyé : pensez à regarder dans les onglets Promotions et Spam.
        </p>
        <a
          href={`https://wa.me/212788521630?text=${encodeURIComponent(paid ? `Bonjour, je viens de m'inscrire à la formation ${name}.` : `Bonjour, je viens de réserver la ${session} gratuite ${name}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          Nous écrire sur WhatsApp
        </a>
      </div>
    );
  }

  const input =
    "w-full rounded-lg border border-gray-300 px-3.5 py-3 text-base text-gray-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 lg:py-2.5 lg:text-sm";
  const label = "mb-1.5 block text-sm font-semibold text-gray-700 lg:mb-1";

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
      <div className="bg-gradient-to-r from-teal-500 to-[#1A4A7A] px-6 py-5 text-white">
        <p className="text-xs font-bold uppercase tracking-wider text-teal-100">{paid ? "🎓 Formation certifiante" : "🎓 Certificat délivré par Eco Responsables"}</p>
        <p className="mt-1 text-lg font-extrabold">{paid ? "Inscrivez-vous à la formation" : `Réservez votre 1ʳᵉ ${session} gratuite`}</p>
        <p className="mt-1 text-sm text-teal-50">
          {paid ? `${paid.price} la formation complète` : "Puis 1450 DH si la formation vous convient"}
          <span className="block text-xs text-teal-100">{paid ? paid.equivalents : "≈ 87 500 XOF · ≈ 344 000 CDF · ≈ 1 317 000 GNF"}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-6 lg:space-y-3 lg:p-5">
        <div>
          <label htmlFor="name" className={label}>Nom complet</label>
          <input id="name" name="name" required autoComplete="name" className={input} placeholder="Prénom Nom" />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Numéro WhatsApp</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={input} placeholder="+212 6 00 00 00 00" />
        </div>
        <div>
          <label htmlFor="email" className={label}>E-mail</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={input} placeholder="vous@exemple.com" />
        </div>
        <div>
          <label htmlFor="country" className={label}>Pays</label>
          <select id="country" name="country" required defaultValue="" className={input}>
            <option value="" disabled>Choisir votre pays</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-amber-500 px-4 py-4 text-base font-bold lg:py-3 text-white shadow transition hover:bg-amber-600 disabled:opacity-60"
        >
          {loading ? "Envoi en cours…" : paid ? "Je m'inscris" : `Réserver ma ${session} gratuite`}
        </button>
        <p className="text-center text-xs text-gray-500">{paid ? "Étape suivante : paiement par carte, RIA ou MoneyGram" : "Gratuit · Sans engagement · Réponse sous 24 h"}</p>
        <p className="text-center text-xs text-gray-500">
          Une question ?{" "}
          <a href="https://wa.me/212788521630" target="_blank" rel="noopener noreferrer" className="font-semibold text-green-700 hover:underline">
            WhatsApp +212 788 521 630
          </a>
        </p>
      </form>
    </div>
  );
}
