"use client";

import { useState } from "react";

const FIELDS = [
  { name: "name", label: "Nom complet", type: "text", placeholder: "Votre nom", autoComplete: "name", required: true },
  { name: "email", label: "Adresse email", type: "email", placeholder: "vous@exemple.com", autoComplete: "email", required: true },
  { name: "phone", label: "Téléphone / WhatsApp", type: "tel", placeholder: "+212 6 00 00 00 00", autoComplete: "tel", required: false },
];

const ERROR = "Votre demande n'a pas pu être envoyée. Réessayez ou contactez-nous sur WhatsApp.";

/** Waiting list for a training that has no date yet. */
export default function NotifyForm({ course, name }: { course: string; name: string }) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, course, message: `Me prévenir à l'ouverture de la formation ${name}` }),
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
      <div role="status" className="rounded-2xl border border-teal-200 bg-teal-50 p-8 text-center">
        <p className="mb-2 text-xl font-bold text-gray-900">C&apos;est noté</p>
        <p className="text-gray-700">Nous vous écrirons dès l&apos;ouverture des inscriptions.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
      <h2 className="text-xl font-bold text-gray-900">Me prévenir à l&apos;ouverture</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Laissez vos coordonnées pour recevoir les dates et le prix. C&apos;est gratuit et sans engagement.
      </p>
      <div className="mt-5 space-y-4">
        {FIELDS.map(({ label, ...input }) => (
          <div key={input.name}>
            <label htmlFor={input.name} className="mb-1.5 block text-sm font-medium text-gray-700">{label}</label>
            <input
              id={input.name}
              {...input}
              className="w-full rounded-xl border border-gray-200 bg-white p-3.5 text-gray-900 placeholder-gray-400 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </div>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-lg bg-amber-500 p-4 font-bold text-white shadow transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Envoi…" : "Me prévenir"}
      </button>
    </form>
  );
}
