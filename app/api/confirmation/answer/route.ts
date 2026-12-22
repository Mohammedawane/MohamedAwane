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
  const email = String(body?.e ?? "");
  const answer = body?.r === "non" ? "non" : body?.r === "oui" ? "oui" : null;
  if (!answer || !Object.hasOwn(SESSIONS, course) || !validSignature(course, email, body?.s)) {
    return NextResponse.json({ ok: false, error: "lien invalide" }, { status: 400 });
  }

  const result = await recordAnswer(course, email, answer);
  if (!result) return NextResponse.json({ ok: false, error: "feuille indisponible" }, { status: 502 });
  if (!result.found) console.warn("[confirmation] email absent de la feuille:", course);
  return NextResponse.json({ ok: true });
}
