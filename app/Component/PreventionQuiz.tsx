"use client";

import { useState } from "react";

const CHOICES = [
  {
    label: "Lui fournir un harnais et un casque",
    feedback: "Utile, mais c'est le dernier recours : le technicien reste exposé à la chute.",
  },
  {
    label: "Le former et afficher des consignes",
    feedback: "Nécessaire, mais insuffisant : le danger est toujours là.",
  },
  {
    label: "Installer un luminaire qui descend au sol",
    feedback: "Exact ! Plus de travail en hauteur, donc plus de risque de chute pour cette tâche.",
  },
];
const BEST = 2;

const LEVELS = [
  { t: "Éliminer le danger", w: "w-full", c: "bg-teal-600" },
  { t: "Remplacer par moins dangereux", w: "w-[92%]", c: "bg-teal-700" },
  { t: "Protection technique et organisation", w: "w-[84%]", c: "bg-[#1A4A7A]" },
  { t: "Consignes et formation", w: "w-[76%]", c: "bg-[#163d66]" },
  { t: "Équipements individuels", w: "w-[68%]", c: "bg-[#0f2f52]" },
];

export default function PreventionQuiz() {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <div className="mb-12 rounded-2xl border-2 border-teal-200 bg-white p-6 shadow-sm md:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Le défi prévention · 10 secondes</p>
      <h2 className="mt-2 text-xl font-bold text-gray-900 md:text-2xl">Quel serait votre premier réflexe ?</h2>
      <p className="mt-3 text-sm leading-relaxed text-gray-700 md:text-base">
        Chaque mois, un technicien monte à 6 mètres sur une échelle pour changer une ampoule. Que faites-vous en priorité ?
      </p>

      <div className="mt-5 space-y-2">
        {CHOICES.map((c, i) => {
          const state =
            picked === null ? "border-gray-300 hover:border-teal-500 hover:bg-teal-50"
            : i === BEST ? "border-teal-500 bg-teal-50"
            : i === picked ? "border-amber-400 bg-amber-50"
            : "border-gray-200 opacity-60";
          return (
            <button
              key={c.label}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold text-gray-900 transition ${state}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A4A7A] text-xs font-bold text-white">
                {"ABC"[i]}
              </span>
              {c.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {picked !== null && (
          <div className="mt-6 border-t border-gray-100 pt-6">
            <p className="text-sm font-bold text-gray-900 md:text-base">{CHOICES[picked].feedback}</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              L&apos;ISO 45001 demande de suivre un ordre de priorité, du plus efficace au moins efficace :
            </p>
            <ol className="mt-4 space-y-1.5">
              {LEVELS.map((l, i) => (
                <li key={l.t} className={`${l.w} ${l.c} mx-auto rounded-lg px-3 py-2.5 text-center text-xs font-semibold text-white sm:text-sm`}>
                  {i + 1}. {l.t}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-gray-700">
              Pendant la formation, vous apprendrez à appliquer cette logique aux risques de votre organisation.
            </p>
            <a href="#inscription" className="mt-4 inline-block rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow transition hover:bg-amber-600">
              Réserver ma journée gratuite
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
