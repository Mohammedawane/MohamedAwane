import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

// Attendance confirmation email. The Google Sheet sends it from its
// "Nexo Skills" menu through /api/confirmation/send; the YES / NO links lead to
// /fr/confirmation, which writes the answer back into the sheet.

const SITE = "https://www.nexo-skills.com";
const WHATSAPP = "+212 788 521 630";

/** The shared key: the `cle` parameter of the Google Sheets webhook URL. */
export function sheetKey(): string | null {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) return null;
  try {
    return new URL(url).searchParams.get("cle");
  } catch {
    return null;
  }
}

export function sameSecret(a: unknown, b: string): boolean {
  if (typeof a !== "string") return false;
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Signature that stops anyone from answering for another participant. */
export function sign(course: string, email: string): string {
  const key = sheetKey();
  if (!key) throw new Error("GOOGLE_SHEETS_WEBHOOK_URL manquant");
  return createHmac("sha256", key).update(`${course}|${email.trim().toLowerCase()}`).digest("base64url").slice(0, 32);
}

export function validSignature(course: string, email: string, signature: unknown): boolean {
  return sheetKey() !== null && sameSecret(signature, sign(course, email));
}

type Session = {
  title: string;
  subject: string;
  /** First day, used for the free session sentence. */
  firstDay: string;
  /** Training days, in UTC. Morocco has been on GMT all year since 20/09/2026. */
  days: { label: string; start: string; end: string }[];
  /** Separate exam day; omitted when the exam takes place on the last training day. */
  exam?: { label: string; date: string; short: string };
  hours: string;
  localTimes: string[];
  meetLinkDate: string;
  price: string;
  /** No free first session: the place is confirmed by the payment. */
  paid?: boolean;
};

export const SESSIONS: Record<string, Session> = {
  "iso-22000": {
    title: "Lead Implementer ISO 22000:2018",
    subject: "ISO 22000 : votre place est réservée, bloquez le 3 janvier",
    firstDay: "dimanche 3 janvier 2027",
    days: [
      { label: "Dimanche 3 janvier : jour 1", start: "20270103T090000Z", end: "20270103T153000Z" },
      { label: "Dimanche 10 janvier : jour 2", start: "20270110T090000Z", end: "20270110T153000Z" },
      { label: "Dimanche 17 janvier : jour 3", start: "20270117T090000Z", end: "20270117T153000Z" },
    ],
    exam: { label: "Dimanche 24 janvier : examen (heure à confirmer)", date: "20270124", short: "24 janvier" },
    hours: "10h00 – 12h30, puis 14h00 – 16h30 (heure du Maroc)",
    localTimes: [
      "9h00 : Sénégal, Mali, Guinée, Burkina Faso, Côte d'Ivoire, Togo, Mauritanie",
      "10h00 : Maroc, Bénin, Niger, Cameroun, Gabon, Congo, Tchad, RD Congo (Kinshasa et ouest)",
      "11h00 : RD Congo (Lubumbashi, Goma, Kasaï et est)",
    ],
    meetLinkDate: "2 janvier",
    price: "1 450 DH",
  },
  "iso-45001": {
    title: "ISO 45001:2018",
    subject: "ISO 45001 : votre place est réservée, bloquez le 9 janvier",
    firstDay: "samedi 9 janvier 2027",
    days: [
      { label: "Samedi 9 janvier : jour 1", start: "20270109T090000Z", end: "20270109T153000Z" },
      { label: "Samedi 16 janvier : jour 2", start: "20270116T090000Z", end: "20270116T153000Z" },
      { label: "Samedi 23 janvier : jour 3 et évaluation", start: "20270123T090000Z", end: "20270123T153000Z" },
    ],
    hours: "10h00 – 12h30, puis 14h00 – 16h30 (heure du Maroc)",
    localTimes: [
      "9h00 : Sénégal, Mali, Guinée, Burkina Faso, Côte d'Ivoire, Togo, Mauritanie",
      "10h00 : Maroc, Bénin, Niger, Cameroun, Gabon, Congo, Tchad, RD Congo (Kinshasa et ouest)",
      "11h00 : RD Congo (Lubumbashi, Goma, Kasaï et est)",
    ],
    meetLinkDate: "8 janvier",
    price: "1 450 DH",
  },
  "iso-9001": {
    title: "Lead Implementer ISO 9001:2026",
    subject: "ISO 9001:2026 : bloquez le 24 janvier",
    firstDay: "dimanche 24 janvier 2027",
    days: [
      { label: "Dimanche 24 janvier : jour 1", start: "20270124T100000Z", end: "20270124T163000Z" },
      { label: "Dimanche 31 janvier : jour 2", start: "20270131T100000Z", end: "20270131T163000Z" },
    ],
    exam: { label: "Dimanche 7 février : examen (heure à confirmer)", date: "20270207", short: "7 février" },
    hours: "10h00 – 12h30, puis 14h00 – 16h30 (heure du Maroc)",
    localTimes: [
      "10h00 : Maroc, Sénégal, Mali, Guinée, Burkina Faso, Côte d'Ivoire, Togo, Mauritanie",
      "11h00 : Bénin, Niger, Cameroun, Gabon, Congo, Tchad, RD Congo (Kinshasa et ouest)",
      "12h00 : RD Congo (Lubumbashi, Goma, Kasaï et est)",
    ],
    meetLinkDate: "23 janvier",
    price: "1 500 DH",
    paid: true,
  },
};

/** "le 3 janvier" style helpers built from the day labels. */
function dayOf(label: string): string {
  return label.split(" : ")[0].replace(/^\S+ /, "");
}

function googleCalendar(text: string, dates: string, details: string, recur?: string): string {
  const p = new URLSearchParams({ action: "TEMPLATE", text, dates, details });
  if (recur) p.set("recur", recur);
  return `https://calendar.google.com/calendar/render?${p}`;
}

/** Same links for everyone: the page asks for the participant's email. */
export function sharedLinks(course: string) {
  return {
    yes: `${SITE}/fr/confirmation?c=${course}&r=oui`,
    no: `${SITE}/fr/confirmation?c=${course}&r=non`,
    ...calendarLinks(course),
  };
}

export function links(course: string, email: string) {
  const q = new URLSearchParams({ c: course, e: email.trim().toLowerCase(), s: sign(course, email) });
  return {
    yes: `${SITE}/fr/confirmation?${q}&r=oui`,
    no: `${SITE}/fr/confirmation?${q}&r=non`,
    ...calendarLinks(course),
  };
}

/** Every date in one weekly event: the training days, then the exam day when
 * it falls one week after the last training day (ISO 22000: 3, 10, 17, 24). */
function calendarEvent(course: string) {
  const s = SESSIONS[course];
  const count = s.days.length + (s.exam ? 1 : 0);
  const exam = s.exam ? ` Examen le ${s.exam.short}, heure à confirmer.` : "";
  return {
    title: `Formation ${s.title} (Nexo Skills)`,
    count,
    details: `Formation en ligne sur Google Meet. Le lien vous sera envoyé le ${s.meetLinkDate}. Horaires : ${s.hours}.${exam}`,
  };
}

export function calendarLinks(course: string) {
  const s = SESSIONS[course];
  const first = s.days[0];
  const e = calendarEvent(course);
  return {
    calendar: googleCalendar(e.title, `${first.start}/${first.end}`, e.details, `RRULE:FREQ=WEEKLY;COUNT=${e.count}`),
    /** Short link for emails: opens Google Agenda with every date. */
    agenda: `${SITE}/api/confirmation/agenda?c=${course}`,
  };
}

function escapeHtml(v: string): string {
  return v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Kept plain on purpose so Gmail files it under Primary, not Promotions. */
export function confirmationEmail(course: string, name: string, email: string) {
  const s = SESSIONS[course];
  const l = links(course, email);
  const hello = name.trim() ? `Bonjour ${name.trim()},` : "Bonjour,";
  const intro = s.paid
    ? `Merci pour votre inscription à la formation ${s.title}. Elle commence le ${s.firstDay} à partir de 10h00, heure du Maroc, en ligne sur Google Meet.`
    : `Merci pour votre inscription à la formation ${s.title}. Votre place est réservée pour la première séance gratuite, le ${s.firstDay} à partir de 10h00, heure du Maroc, en ligne sur Google Meet.`;
  const free = s.paid
    ? `La formation coûte ${s.price}, à régler par RIA ou MoneyGram. Votre place est confirmée à la réception du paiement.`
    : `Vous ne payez rien avant cette première séance. Vous découvrez le formateur et sa méthode, puis vous décidez de continuer ou non. La formation complète coûte ${s.price}.`;
  const dayList = [...s.days.map((d) => d.label), ...(s.exam ? [s.exam.label] : [])];
  const firstDate = dayOf(s.days[0].label);
  const others = s.days.slice(1).map((d) => dayOf(d.label).replace(/ janvier$/, ""));
  const remind = `Si le lien n'ajoute que le ${firstDate}, notez aussi le ${others.join(" et le ")}.`;

  const text = `${hello}

${intro}

1. Confirmez votre présence
Touchez ce lien : OUI, je serai présent(e)
${l.yes}

2. Bloquez les dates dans votre agenda
Ajouter toutes les dates à votre agenda : ${l.agenda}

${dayList.map((d) => `• ${d}`).join("\n")}

Horaires de chaque journée : ${s.hours}. ${remind}

La séance commence chez vous à :
${s.localTimes.map((t) => `• ${t}`).join("\n")}

${free}

Le lien Google Meet vous sera envoyé le ${s.meetLinkDate}.

À très bientôt,
L'équipe Nexo Skills
WhatsApp : ${WHATSAPP}

Vous n'êtes plus intéressé(e) ? Touchez ce lien et nous ne vous écrirons plus à ce sujet :
${l.no}`;

  const a = (href: string, label: string) => `<a href="${escapeHtml(href)}">${label}</a>`;
  const list = (items: string[]) => `<ul style="margin:0 0 16px;padding-left:20px;">${items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222222;">
      <p>${escapeHtml(hello)}</p>
      <p>${escapeHtml(intro)}</p>
      <p><strong>1. Confirmez votre présence</strong><br>
      Touchez ce lien : <strong>${a(l.yes, "OUI, je serai présent(e)")}</strong></p>
      <p><strong>2. Bloquez les dates dans votre agenda</strong><br>
      ${a(l.agenda, "Ajouter toutes les dates à votre agenda")}</p>
      ${list(dayList)}
      <p>Horaires de chaque journée : ${escapeHtml(s.hours)}. ${escapeHtml(remind)}</p>
      <p style="margin-bottom:4px;">La séance commence chez vous à :</p>
      ${list(s.localTimes)}
      <p>${escapeHtml(free)}</p>
      <p>Le lien Google Meet vous sera envoyé le ${escapeHtml(s.meetLinkDate)}.</p>
      <p>À très bientôt,<br>L'équipe Nexo Skills<br>WhatsApp : ${WHATSAPP}</p>
      <p style="font-size:13px;color:#666666;">Vous n'êtes plus intéressé(e) ? ${a(l.no, "Touchez ce lien")} et nous ne vous écrirons plus à ce sujet.</p>
    </div>`;

  return { subject: s.subject, text, html };
}

/** Calendar file for Outlook, Apple Calendar and others. */
export function icsFile(course: string): string {
  const s = SESSIONS[course];
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const first = s.days[0];
  const e = calendarEvent(course);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nexo Skills//Formations//FR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${course}-cours@nexo-skills.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${first.start}`,
    `DTEND:${first.end}`,
    `RRULE:FREQ=WEEKLY;COUNT=${e.count}`,
    `SUMMARY:${e.title}`,
    `DESCRIPTION:${e.details}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n") + "\r\n";
}

/** Personal code of a short link (/r/<course>/<code>), computed by the sheet. */
export const isShortCode = (code: unknown): code is string => typeof code === "string" && /^[0-9a-f]{12}$/.test(code);

/** Writes the answer into the participant's row, found by email or by short-link
 * code. Returns null if the sheet failed. */
export async function recordAnswer(course: string, who: { email: string } | { code: string }, answer: "oui" | "non") {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) return null;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // With a code, the email is a placeholder: a sheet script that does not know
      // codes yet then finds nobody instead of filling an empty row.
      body: JSON.stringify({ action: "presence", course, answer, ...("code" in who ? { code: who.code, email: "code" } : { email: who.email.trim().toLowerCase() }) }),
      signal: AbortSignal.timeout(25_000),
    });
    const result = await res.json().catch(() => null);
    if (!result?.ok) {
      console.error("[confirmation] la feuille a refusé la réponse:", result?.error);
      return null;
    }
    return result as { ok: true; found?: boolean; email?: string };
  } catch (err) {
    console.error("[confirmation] feuille injoignable:", err);
    return null;
  }
}
