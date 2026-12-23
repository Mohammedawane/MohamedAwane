import { NextRequest, NextResponse } from "next/server";
import { recordAnswer, SESSIONS, validSignature } from "@/app/lib/confirmation";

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
  if (!answer || !Object.hasOwn(SESSIONS, course) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "email invalide" }, { status: 400 });
  }
  // Personal links are signed; the shared link sent to everyone is not, so its
  // answers only reach the team by email and are checked before going in the sheet.
  const signed = validSignature(course, email, body?.s);

  const [mailed, sheet] = await Promise.all([
    notifyTeam(course, email, answer),
    signed ? recordAnswer(course, email, answer) : Promise.resolve(null),
  ]);
  if (!mailed && !sheet) return NextResponse.json({ ok: false, error: "réponse non enregistrée" }, { status: 502 });
  return NextResponse.json({ ok: true });
}

async function notifyTeam(course: string, email: string, answer: "oui" | "non"): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) return false;
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const label = SESSIONS[course].title.replace("Lead Implementer ", "").replace(/:\d{4}$/, "");
  const word = answer === "oui" ? "OUI" : "NON";
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || "Nexo Skills <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL ?? "info@nexo-skills.com",
    subject: `Présence ${label} : ${word} — ${email}`,
    text: `${email} a répondu ${word} à l'email de confirmation de présence (${SESSIONS[course].title}).`,
  });
  if (error) console.error("[confirmation] notification non envoyée:", error.message);
  return !error;
}
