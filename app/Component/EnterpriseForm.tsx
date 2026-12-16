"use client";

import { useState } from "react";
import { FORMATIONS } from "@/app/data/formations";
import { UPCOMING } from "@/app/data/upcoming";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white p-4 text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100";
const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

const INPUTS = [
  { name: "company", label: "Nom de l'entreprise", type: "text", placeholder: "Nom de votre société", required: true },
  { name: "name", label: "Votre nom", type: "text", placeholder: "Votre nom complet", required: true },
  { name: "email", label: "Email professionnel", type: "email", placeholder: "vous@entreprise.com", required: true },
  { name: "phone", label: "Téléphone / WhatsApp", type: "tel", placeholder: "+212 6 00 00 00 00", required: false },
];

const SELECTS = [
  { name: "training", label: "Formation souhaitée", options: [...[...FORMATIONS, ...UPCOMING].map((f) => f.name), "Plusieurs formations", "Je ne sais pas encore"] },
  { name: "teamSize", label: "Personnes à former", options: ["1 à 10", "11 à 50", "51 à 200", "Plus de 200"] },
];

const ERROR = "Votre demande n'a pas pu être envoyée. Réessayez ou contactez-nous sur WhatsApp.";

export default function EnterpriseForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // onSubmit rather than action: React clears the fields after an action, which
  // would erase the visitor's text when sending fails.
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${get("name")} — ${get("company")}`,
          email: get("email"),
          phone: get("phone"),
          message: [
            "[Demande Entreprise]",
            `Entreprise : ${get("company")}`,
            `Formation : ${get("training")}`,
            `Personnes à former : ${get("teamSize")}`,
            "",
            get("message"),
          ].join("\n"),
        }),
      });
      if (res.ok) setSent(true);
      else setError((await res.json().catch(() => null))?.error ?? ERROR);
    } catch {
      setError(ERROR);
    }
    setLoading(false);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border border-teal-200 bg-teal-50 p-10 text-center">
        <p className="mb-2 text-xl font-bold text-gray-900">Demande envoyée</p>
        <p className="text-gray-700">Nous vous recontactons sous 24 heures.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        {INPUTS.map(({ label, ...input }) => (
          <div key={input.name}>
            <label htmlFor={`ent-${input.name}`} className={labelClass}>{label}</label>
            <input id={`ent-${input.name}`} {...input} className={inputClass} />
          </div>
        ))}
        {SELECTS.map((s) => (
          <div key={s.name}>
            <label htmlFor={`ent-${s.name}`} className={labelClass}>{s.label}</label>
            <select id={`ent-${s.name}`} name={s.name} className={inputClass}>
              {s.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        ))}
        <div className="md:col-span-2">
          <label htmlFor="ent-message" className={labelClass}>Vos besoins</label>
          <textarea
            id="ent-message"
            name="message"
            required
            rows={5}
            placeholder="Vos objectifs, vos contraintes, la période souhaitée…"
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-xl bg-[#1A4A7A] p-4 font-bold text-white shadow transition hover:bg-[#0f2f52] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Envoi…" : "Envoyer ma demande"}
      </button>
    </form>
  );
}
