"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  course: string;
  email: string;
  signature: string;
  /** Shared link: the participant types the email used to register. */
  askEmail: boolean;
  /** Null: the participant chooses on the page. */
  answer: "oui" | "non" | null;
  /** Short link: personal code that stands for the email. */
  code?: string;
  title: string;
  /** The training has no free first session. */
  paid?: boolean;
  firstDay: string;
  /** Google Agenda link holding every training date. */
  calendar: string;
};

type State = "idle" | "sending" | "done" | "error";

const WHATSAPP = "https://wa.me/212788521630";

export default function ConfirmAnswer({ course, email, signature, askEmail, answer: asked, code, title, paid, firstDay, calendar }: Props) {
  const [state, setState] = useState<State>("idle");
  const [answer, setAnswer] = useState(asked);
  const [typed, setTyped] = useState("");
  const started = useRef(false);
  const form = useRef<HTMLFormElement>(null);

  async function send(r: "oui" | "non") {
    setState("sending");
    try {
      const res = await fetch("/api/confirmation/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(code ? { c: course, k: code, r } : { c: course, e: askEmail ? typed : email, s: signature, r }),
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
    if (asked !== "oui" || askEmail || started.current) return;
    started.current = true;
    void send("oui");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The sheet may not know the typed address. The page never says so (it would
  // reveal who is registered); it shows the address so a typo can be corrected.
  const typedNote = askEmail && (
    <p className="mt-6 text-sm text-gray-600">
      Réponse envoyée pour <strong className="break-all">{typed.trim()}</strong>. Ce n&apos;est pas l&apos;adresse de votre inscription ?{" "}
      <button
        type="button"
        onClick={() => {
          setAnswer(asked);
          setState("idle");
        }}
        className="font-semibold text-teal-700 underline"
      >
        Corriger l&apos;adresse
      </button>
    </p>
  );

  // Short link: nothing is recorded before a click on YES or NO.
  if (!answer || (!asked && state === "sending")) {
    const choose = (r: "oui" | "non") => {
      if (form.current && !form.current.reportValidity()) return;
      setAnswer(r);
      void send(r);
    };
    const label = (r: "oui" | "non", text: string) => (state === "sending" && answer === r ? "Envoi…" : text);
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Serez-vous présent(e) ?</h1>
        <p className="mt-3 text-gray-700">
          Première séance de la formation {title}, le <strong>{firstDay}</strong>.{!paid && " Elle est gratuite et sans engagement."}
        </p>
        {askEmail && (
          <form ref={form} onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="email-inscription" className="mt-6 block text-sm font-medium text-gray-700">
              1. Écrivez l&apos;adresse email de votre inscription
            </label>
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
            <p className="mt-6 text-sm font-medium text-gray-700">2. Choisissez votre réponse</p>
          </form>
        )}
        <button
          type="button"
          disabled={state === "sending"}
          onClick={() => choose("oui")}
          className={`${askEmail ? "mt-1.5" : "mt-6"} w-full rounded-lg bg-green-700 px-6 py-4 text-lg font-bold text-white hover:bg-green-800 disabled:opacity-60`}
        >
          {label("oui", "OUI, je serai présent(e)")}
        </button>
        <button
          type="button"
          disabled={state === "sending"}
          onClick={() => choose("non")}
          className="mt-3 w-full rounded-lg border border-gray-300 bg-white px-6 py-4 text-lg font-bold text-gray-800 hover:bg-gray-50 disabled:opacity-60"
        >
          {label("non", "NON, je ne pourrai pas")}
        </button>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div role="alert">
        <h1 className="text-2xl font-bold text-gray-900">Votre réponse n&apos;a pas pu être enregistrée</h1>
        <p className="mt-3 text-gray-700">
          Réessayez dans quelques minutes, ou répondez simplement à notre message. Vous pouvez aussi nous écrire sur{" "}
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
          {typedNote}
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
      <a
        href={calendar}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 block rounded-lg bg-amber-500 px-5 py-4 text-center font-bold text-white hover:bg-amber-600"
      >
        📅 Ajouter les dates de la formation à mon agenda
      </a>
      {typedNote}
    </div>
  );
}
