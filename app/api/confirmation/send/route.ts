import { NextRequest, NextResponse } from "next/server";
import { confirmationEmail, sameSecret, SESSIONS, sheetKey } from "@/app/lib/confirmation";

// Called by the Google Sheet ("Nexo Skills" menu), one participant at a time.
export async function POST(req: NextRequest) {
  const key = sheetKey();
  const body = await req.json().catch(() => null);
  if (!key || !body || !sameSecret(body.cle, key)) {
    return NextResponse.json({ ok: false, error: "cle invalide" }, { status: 401 });
  }

  const { course, name } = body;
  const email = String(body.email ?? "").trim();
  if (!Object.hasOwn(SESSIONS, course)) {
    return NextResponse.json({ ok: false, error: `aucun email prévu pour ${course}` }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "email invalide" }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
    return NextResponse.json({ ok: false, error: "RESEND_API_KEY ou RESEND_FROM manquant" }, { status: 500 });
  }

  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send({
    from: process.env.RESEND_FROM,
    to: email,
    replyTo: "info@nexo-skills.com",
    ...confirmationEmail(course, String(name ?? ""), email),
  });
  if (error) {
    console.error("[confirmation] envoi refusé:", error.message);
    return NextResponse.json({ ok: false, error: error.message }, { status: 502 });
  }
  return NextResponse.json({ ok: true, id: data?.id });
}
