"use client";

import { createContext, useContext, useState } from "react";
import { EXAMPLES, GOALS, LEVELS, OTHER_GOAL, UNKNOWN_LEVEL, type Goal, type Level } from "@/app/data/english";
import { fbTrack } from "./FacebookPixel";

const COUNTRIES = [
  "Algérie", "Bénin", "Burkina Faso", "Burundi", "Cameroun", "Centrafrique", "Comores", "Congo-Brazzaville",
  "Côte d'Ivoire", "Djibouti", "Gabon", "Guinée", "Guinée-Bissau", "Guinée équatoriale", "Madagascar", "Mali",
  "Maroc", "Mauritanie", "Niger", "RD Congo", "Rwanda", "Sénégal", "Tchad", "Togo", "Tunisie", "Autre",
];

const ERROR = "Votre demande n'a pas pu être envoyée. Réessayez ou écrivez-nous sur WhatsApp.";
const WHATSAPP_DONE =
  "https://wa.me/212788521630?text=" +
  encodeURIComponent("Bonjour, je viens de réserver mes 30 minutes d'anglais gratuites. Voici mes disponibilités : ");

type Profile = { goal: string; level: string; setGoal: (v: string) => void; setLevel: (v: string) => void };
const ProfileContext = createContext<Profile | null>(null);

function useProfile() {
  const profile = useContext(ProfileContext);
  if (!profile) throw new Error("useProfile needs an EnglishProfile parent");
  return profile;
}

/** Shares the goal and level between the lesson preview and the booking form. */
export function EnglishProfile({ children }: { children: React.ReactNode }) {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  return <ProfileContext value={{ goal, level, setGoal, setLevel }}>{children}</ProfileContext>;
}

function Choices({ legend, options, value, onChange }: {
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-white">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={o === value}
            onClick={() => onChange(o)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
              o === value ? "bg-teal-300 text-[#0f2f52]" : "bg-white/12 text-white hover:bg-white/20"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Shows how the same hour changes with the learner's goal and level. */
export function LessonPreview() {
  const { goal, level, setGoal, setLevel } = useProfile();
  const g = (GOALS as readonly string[]).includes(goal) ? (goal as Goal) : GOALS[0];
  const l = (LEVELS as readonly string[]).includes(level) ? (level as Level) : LEVELS[1];
  const example = EXAMPLES[g][l];

  return (
    <div>
      <div className="relative flex min-h-64 flex-col justify-between rounded-3xl rounded-bl-none bg-white p-6 text-[#0f2f52] md:min-h-72 md:p-8" aria-live="polite">
        <p lang="en" className="text-balance text-[1.7rem] font-extrabold leading-tight tracking-tight md:text-4xl">
          “{example.say}”
        </p>
        <p className="mt-6 border-t border-gray-200 pt-4 text-base text-gray-700">
          <strong className="text-[#0f2f52]">Cette séance :</strong> {example.work}
        </p>
        <svg aria-hidden viewBox="0 0 32 28" className="absolute -bottom-[27px] left-0 h-7 w-8 fill-white"><path d="M0 0h32C20 4 8 14 0 28z" /></svg>
      </div>
      <div className="mt-12 space-y-5">
        <Choices legend="Votre objectif" options={GOALS} value={g} onChange={(v) => { setGoal(v); if (!level) setLevel(l); }} />
        <Choices legend="Votre niveau" options={LEVELS} value={l} onChange={(v) => { setLevel(v); if (!goal) setGoal(g); }} />
      </div>
      <p className="mt-4 text-sm text-white/75">Exemples de séances. Votre programme est défini avec vous.</p>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-3 text-base text-gray-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/25";
const labelClass = "mb-1.5 block text-sm font-semibold text-gray-800";

export function EnglishForm() {
  const { goal, level, setGoal, setLevel } = useProfile();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const query = new URLSearchParams(window.location.search);
    const fromFacebook = query.has("fbclid") || /facebook|instagram|^(fb|ig)$/i.test(query.get("utm_source") ?? "");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          course: "anglais-individuel",
          country: get("country"),
          source: fromFacebook ? "Facebook" : "Site web",
          message: `Réservation de la séance d'essai de 30 minutes\nPays : ${get("country")}\nObjectif : ${goal}\nNiveau : ${level}`,
        }),
      });
      if (res.ok) {
        setSent(true);
        fbTrack("Lead", { content_name: "anglais-individuel", content_category: "seance-gratuite" });
      } else {
        setError((await res.json().catch(() => null))?.error ?? ERROR);
      }
    } catch {
      setError(ERROR);
    }
    setLoading(false);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 shadow-lg">
        <h3 className="text-2xl font-extrabold text-[#0f2f52]">Votre demande est bien reçue</h3>
        <p className="mt-3 text-base leading-relaxed text-gray-700">
          Nous vous écrivons sous 24 h sur WhatsApp pour fixer l&apos;heure de vos 30 minutes gratuites. Pour aller plus vite,
          envoyez-nous déjà vos disponibilités.
        </p>
        <a href={WHATSAPP_DONE} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3.5 text-base font-bold text-white transition hover:bg-green-800">
          Envoyer mes disponibilités
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-lg md:p-8">
      <h2 className="text-2xl font-extrabold text-[#0f2f52]">Réservez vos 30 minutes gratuites</h2>
      <p className="mt-1.5 text-base text-gray-600">Nous fixons l&apos;heure avec vous sur WhatsApp.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Nom complet</label>
          <input id="name" name="name" required autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="country" className={labelClass}>Pays</label>
          <select id="country" name="country" required defaultValue="" className={inputClass}>
            <option value="" disabled>Choisir</option>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Numéro WhatsApp, avec l&apos;indicatif</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+225…" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>E-mail</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="goal" className={labelClass}>Votre objectif</label>
          <select id="goal" name="goal" required value={goal} onChange={(e) => setGoal(e.target.value)} className={inputClass}>
            <option value="" disabled>Choisir</option>
            {[...GOALS, OTHER_GOAL].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="level" className={labelClass}>Votre niveau</label>
          <select id="level" name="level" required value={level} onChange={(e) => setLevel(e.target.value)} className={inputClass}>
            <option value="" disabled>Choisir</option>
            {[...LEVELS, UNKNOWN_LEVEL].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-lg bg-amber-400 px-4 py-4 text-base font-bold text-[#0f2f52] transition hover:bg-amber-300 disabled:opacity-60"
      >
        {loading ? "Envoi en cours…" : "Réserver ma séance gratuite"}
      </button>
      <p className="mt-3 text-center text-sm text-gray-600">Gratuit et sans engagement. Réponse sous 24 h.</p>
    </form>
  );
}
