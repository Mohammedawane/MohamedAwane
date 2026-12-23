"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  course: string;
  email: string;
  signature: string;
  /** Shared link: the participant types the email used to register. */
  askEmail: boolean;
  answer: "oui" | "non";
  title: string;
  firstDay: string;
  calendar: { days: string; exam: string | null; examShort: string | null; ics: string; count: number };
};

type State = "idle" | "sending" | "done" | "error";

const WHATSAPP = "https://wa.me/212788521630";

export default function ConfirmAnswer({ course, email, signature, askEmail, answer, title, firstDay, calendar }: Props) {
  const [state, setState] = useState<State>("idle");
  const [typed, setTyped] = useState("");
  const started = useRef(false);

  async function send(r: "oui" | "non") {
    setState("sending");
    try {
      const res = await fetch("/api/confirmation/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ c: course, e: askEmail ? typed : email, s: signature, r }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  // "Yes" is recorded on opening the page. It runs in the browser, so the link
  // scanners of mail services, which do not run scripts, cannot confirm for the
  // participant. "No" always waits for a click.
  useEffect(() => {
    if (answer !== "oui" || askEmail || started.current) return;
    started.current = true;
    void send("oui");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state === "error") {
    return (
      <div role="alert">
        <h1 className="text-2xl font-bold text-gray-900">Votre réponse n&apos;a pas pu être enregistrée</h1>
        <p className="mt-3 text-gray-700">
          Réessayez dans quelques minutes, ou répondez simplement à notre email. Vous pouvez aussi nous écrire sur{" "}
          <a href={WHATSAPP} className="font-semibold text-teal-700 underline">WhatsApp</a>.
        </p>
        <button
          type="button"
          onClick={() => send(answer)}
          className="mt-6 rounded-lg bg-[#1A4A7A] px-6 py-3 font-bold text-white hover:bg-[#0f2f52]"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (askEmail && state !== "done") {
    const yes = answer === "oui";
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(answer);
        }}
      >
        <h1 className="text-2xl font-bold text-gray-900">
          {yes ? "Confirmez votre présence" : "Vous ne souhaitez plus suivre la formation ?"}
        </h1>
        <p className="mt-3 text-gray-700">
          {yes
            ? `Indiquez l'adresse email utilisée lors de votre inscription à la formation ${title}.`
            : `Indiquez l'adresse email utilisée lors de votre inscription : nous ne vous écrirons plus au sujet de la formation ${title}.`}
        </p>
        <label htmlFor="email-inscription" className="mt-6 block text-sm font-medium text-gray-700">Votre adresse email</label>
        <input
          id="email-inscription"
          type="email"
          required
          autoComplete="email"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="vous@exemple.com"
          className="mt-1.5 w-full rounded-xl border border-gray-200 p-4 text-gray-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className={`mt-5 w-full rounded-lg px-6 py-4 font-bold text-white disabled:opacity-60 ${yes ? "bg-amber-500 hover:bg-amber-600" : "bg-[#1A4A7A] hover:bg-[#0f2f52]"}`}
        >
          {state === "sending" ? "Envoi…" : yes ? "OUI, je serai présent(e)" : "Je ne suis plus intéressé(e)"}
        </button>
      </form>
    );
  }

  if (answer === "non") {
    if (state === "done") {
      return (
        <div role="status">
          <h1 className="text-2xl font-bold text-gray-900">C&apos;est noté</h1>
          <p className="mt-3 text-gray-700">Nous ne vous écrirons plus au sujet de cette formation. Merci de nous avoir prévenus.</p>
        </div>
      );
    }
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Vous ne souhaitez plus suivre la formation ?</h1>
        <p className="mt-3 text-gray-700">
          Confirmez et nous ne vous écrirons plus au sujet de la formation {title}.
        </p>
        <button
          type="button"
          disabled={state === "sending"}
          onClick={() => send("non")}
          className="mt-6 rounded-lg bg-[#1A4A7A] px-6 py-3 font-bold text-white hover:bg-[#0f2f52] disabled:opacity-60"
        >
          {state === "sending" ? "Envoi…" : "Je ne suis plus intéressé(e)"}
        </button>
        <p className="mt-4 text-sm text-gray-600">Vous avez cliqué par erreur ? Fermez simplement cette page.</p>
      </div>
    );
  }

  if (state !== "done") {
    return (
      <p role="status" className="text-gray-700">
        Enregistrement de votre réponse…
      </p>
    );
  }

  return (
    <div role="status">
      <h1 className="text-2xl font-bold text-gray-900">Merci, votre présence est confirmée</h1>
      <p className="mt-3 text-gray-700">
        Rendez-vous le <strong>{firstDay}</strong> pour la première séance de la formation {title}. Le lien Google Meet
        vous sera envoyé par email et sur WhatsApp.
      </p>
      <h2 className="mt-8 font-bold text-gray-900">Ajoutez les dates à votre agenda</h2>
      <div className="mt-4 space-y-3">
        <a href={calendar.days} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-amber-500 px-5 py-3.5 text-center font-bold text-white hover:bg-amber-600">
          Ajouter les {calendar.count} journées à Google Agenda
        </a>
        {calendar.exam && (
          <a href={calendar.exam} target="_blank" rel="noopener noreferrer" className="block rounded-lg border-2 border-[#1A4A7A] px-5 py-3 text-center font-semibold text-[#1A4A7A] hover:bg-gray-50">
            Ajouter l&apos;examen du {calendar.examShort}
          </a>
        )}
        <a href={calendar.ics} className="block py-2 text-center text-sm font-semibold text-teal-700 underline">
          Autre agenda (Outlook, iPhone)
        </a>
      </div>
    </div>
  );
}
