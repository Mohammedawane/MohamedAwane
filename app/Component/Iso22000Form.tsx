"use client";

import { useState } from "react";
import { fbTrack } from "./FacebookPixel";

const COUNTRIES = [
  "Maroc", "Sénégal", "Côte d'Ivoire", "Mali", "Burkina Faso", "Guinée",
  "Cameroun", "RD Congo", "Congo-Brazzaville", "Bénin", "Togo", "Niger",
  "Gabon", "Mauritanie", "Tunisie", "Algérie", "Autre",
];

type Choice = "essai" | "inscription";

export default function Iso22000Form() {
  const [choice, setChoice] = useState<Choice>("essai");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name");
    const email = get("email");
    const phone = get("phone");

    const message = [
      `Demande : ${choice === "essai" ? "Première séance GRATUITE (essai)" : "Inscription directe à la formation"}`,
      `Pays : ${get("country")}`,
      `Fonction / profession : ${get("job") || "—"}`,
      `Organisme : ${get("company") || "—"}`,
      `Niveau en hygiène / sécurité alimentaire : ${get("level")}`,
      get("message") ? `\nMessage :\n${get("message")}` : "",
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, course: "iso-22000", message }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Une erreur est survenue. Réessayez.");
        return;
      }
      setSent(true);
      fbTrack("Lead", { content_name: "iso-22000", content_category: choice });
    } catch {
      setError("Une erreur est survenue. Réessayez ou contactez-nous sur WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-500">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="h-7 w-7">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-bold text-gray-900">Demande bien reçue !</h3>
        <p className="mb-6 text-sm leading-relaxed text-gray-600">
          Merci. Notre équipe vous contacte sous 24 h par WhatsApp ou par e-mail pour confirmer
          {choice === "essai" ? " votre place à la première séance gratuite." : " votre inscription et les modalités de paiement."}
        </p>
        <a
          href="https://wa.me/212788521630?text=Bonjour%2C%20je%20viens%20de%20m%27inscrire%20%C3%A0%20la%20formation%20ISO%2022000%20Lead%20Implementer."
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
    "w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20";
  const label = "mb-1.5 block text-xs font-semibold text-gray-700";

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
      <div className="bg-gradient-to-r from-teal-500 to-[#1A4A7A] px-6 py-5 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-100">Formation certifiante</p>
        <p className="mt-1 text-3xl font-extrabold">1450 DH</p>
        <p className="mt-1 text-xs text-teal-50">≈ 87 500 XOF · ≈ 344 000 CDF · ≈ 1 317 000 GNF</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
          {([
            ["essai", "1ʳᵉ séance gratuite"],
            ["inscription", "M'inscrire directement"],
          ] as const).map(([value, text]) => (
            <button
              key={value}
              type="button"
              onClick={() => setChoice(value)}
              className={`rounded-lg px-2 py-2 text-xs font-semibold transition ${
                choice === value ? "bg-white text-[#1A4A7A] shadow" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {text}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="name" className={label}>Nom complet *</label>
          <input id="name" name="name" required autoComplete="name" className={input} placeholder="Prénom Nom" />
        </div>
        <div>
          <label htmlFor="email" className={label}>E-mail *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={input} placeholder="vous@exemple.com" />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Téléphone WhatsApp *</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={input} placeholder="+212 6 00 00 00 00" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="country" className={label}>Pays *</label>
            <select id="country" name="country" required defaultValue="" className={input}>
              <option value="" disabled>Choisir…</option>
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="level" className={label}>Niveau HSA *</label>
            <select id="level" name="level" required defaultValue="" className={input}>
              <option value="" disabled>Choisir…</option>
              <option>Débutant</option>
              <option>Notions de base</option>
              <option>Expérimenté</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="job" className={label}>Fonction / profession</label>
          <input id="job" name="job" className={input} placeholder="Ex. Responsable qualité, étudiant…" />
        </div>
        <div>
          <label htmlFor="company" className={label}>Entreprise / organisme</label>
          <input id="company" name="company" autoComplete="organization" className={input} placeholder="Optionnel" />
        </div>
        <div>
          <label htmlFor="message" className={label}>Une question ?</label>
          <textarea id="message" name="message" rows={3} className={input} placeholder="Optionnel" />
        </div>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-amber-500 px-4 py-3.5 text-sm font-bold text-white shadow transition hover:bg-amber-600 disabled:opacity-60"
        >
          {loading
            ? "Envoi en cours…"
            : choice === "essai"
              ? "Réserver ma séance gratuite"
              : "Envoyer mon inscription"}
        </button>
        <p className="text-center text-xs text-gray-500">
          Sans engagement · Réponse sous 24 h · Places limitées
        </p>
      </form>
    </div>
  );
}
