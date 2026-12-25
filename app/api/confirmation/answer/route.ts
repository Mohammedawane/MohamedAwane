import { NextRequest, NextResponse } from "next/server";
import { isShortCode, recordAnswer, SESSIONS } from "@/app/lib/confirmation";

const hits = new Map<string, { count: number; reset: number }>();
function allowed(ip: string): boolean {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  return ++rec.count <= 10;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allowed(ip)) return NextResponse.json({ ok: false }, { status: 429 });

  const body = await req.json().catch(() => null);
  const course = String(body?.c ?? "");
  const email = String(body?.e ?? "").trim().toLowerCase().slice(0, 200);
  const answer = body?.r === "non" ? "non" : body?.r === "oui" ? "oui" : null;
  if (!answer || !Object.hasOwn(SESSIONS, course)) {
    return NextResponse.json({ ok: false, error: "demande invalide" }, { status: 400 });
  }

  // Short link: only the sheet knows whose code it is.
  if (body?.k !== undefined) {
    if (!isShortCode(body.k)) return NextResponse.json({ ok: false, error: "lien invalide" }, { status: 400 });
    const row = await recordAnswer(course, { code: body.k }, answer);
    if (!row?.found) return NextResponse.json({ ok: false, error: "réponse non enregistrée" }, { status: 502 });
    await notifyTeam(course, row.email ?? "Un participant", answer).catch(() => false);
    return NextResponse.json({ ok: true });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "email invalide" }, { status: 400 });
  }
  // The shared link is not signed: the sheet only fills the row whose email
  // matches a registrant, and the team gets an email for every answer.

  const sheet = await recordAnswer(course, { email }, answer);
  const mailed = await notifyTeam(course, email, answer, sheet?.found === false).catch(() => false);
  // Same reply when the address is unknown: the page must not reveal who is registered.
  if (!mailed && !sheet?.found) return NextResponse.json({ ok: false, error: "réponse non enregistrée" }, { status: 502 });
  return NextResponse.json({ ok: true });
}

async function notifyTeam(course: string, email: string, answer: "oui" | "non", unknown = false): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) return false;
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const label = SESSIONS[course].title.replace("Lead Implementer ", "").replace(/:\d{4}$/, "");
  const word = answer === "oui" ? "OUI" : "NON";
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || "Nexo Skills <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL ?? "info@nexo-skills.com",
    subject: `Présence ${label} : ${word} — ${email}${unknown ? " (email absent de la liste)" : ""}`,
    text: `${email} a répondu ${word} à la demande de confirmation de présence (${SESSIONS[course].title}).${unknown ? "\n\nCette adresse n'est pas dans la feuille de suivi : la réponse n'y est pas notée. C'est sans doute une faute de frappe ou une autre adresse que celle de l'inscription." : ""}`,
  });
  if (error) console.error("[confirmation] notification non envoyée:", error.message);
  return !error;
}
