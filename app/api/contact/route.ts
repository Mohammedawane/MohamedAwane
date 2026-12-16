import { after, NextRequest, NextResponse } from "next/server";
import { escapeHtml, isoConfirmationEmail } from "./iso-email";

// Resend's shared test sender only delivers to the Resend account owner.
// Set RESEND_FROM to an address on a verified domain to reach customers.
const TEST_FROM = "Nexo Skills <onboarding@resend.dev>";
const FROM = process.env.RESEND_FROM || TEST_FROM;

const ipHits = new Map<string, { count: number; reset: number }>();
function rateLimit(ip: string, max = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const rec = ipHits.get(ip);
  if (!rec || now > rec.reset) { ipHits.set(ip, { count: 1, reset: now + windowMs }); return true; }
  if (rec.count >= max) return false;
  rec.count++;
  return true;
}

const COURSE_LABELS: Record<string, string> = {
  "qa":                    "QA & Tests IA",
  "a11y":                  "Accessibilité web",
  "web":                   "Créer son site web avec l'IA",
  "iso":                   "ISO 9001 Management Qualité",
  "audit":                 "Auditeur qualité ISO 9001",
  "tutorat-francais":      "Tutorat Français",
  "tutorat-anglais":       "Tutorat Anglais",
  "tutorat-math":          "Tutorat Mathématiques",
  "anglais-vacances-ete":  "Pack Vacances — Anglais pour enfants",
  "iso-22000":             "Lead Implementer ISO 22000:2018",
  "iso-45001":             "ISO 45001:2018 Santé et sécurité au travail",
  "multiple":              "Plusieurs formations",
};

async function appendToSheet(data: {
  name: string;
  email: string;
  phone?: string;
  course?: string;
  country?: string;
  source?: string;
  message: string;
}) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) return;
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        courseLabel: data.course ? (COURSE_LABELS[data.course] ?? data.course) : "Contact général",
      }),
      signal: AbortSignal.timeout(25_000),
    });
    // Apps Script answers 200 even on failure, so read the result itself.
    const result = await res.json().catch(() => null);
    if (!result?.ok) console.error("[contact] Google Sheets refused the row:", res.status, result?.error);
  } catch (err) {
    console.error("[contact] Google Sheets webhook failed:", err);
  }
}

export async function GET() {
  return NextResponse.json({
    RESEND_API_KEY: process.env.RESEND_API_KEY ? "defini" : "NON DEFINI",
    CONTACT_EMAIL: process.env.CONTACT_EMAIL ? "defini" : "NON DEFINI",
  });
}

export async function POST(req: NextRequest) {
  console.log("[contact] POST received");
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Trop de demandes. Réessayez dans une minute." }, { status: 429 });
  }
  try {
    const { name, email, phone, message, course, country, source } = await req.json();
    console.log("[contact] data:", { name, email, course });

    if (!name || !email) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("[contact] RESEND_API_KEY manquant");
      return NextResponse.json({ error: "Email non configuré" }, { status: 500 });
    }

    // Runs after the response, so a slow sheet never delays the booking.
    after(() => appendToSheet({ name, email, phone, course, country, source, message }));

    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const notifyEmail = process.env.CONTACT_EMAIL ?? "info@nexo-skills.com";
    const courseLabel = course ? (COURSE_LABELS[course] ?? course) : null;

    const notification = {
      to: notifyEmail,
      replyTo: email,
      subject: courseLabel
        ? `Nexo Skills — ${courseLabel} — ${name}`
        : `Nexo Skills — Message de ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
          <h2 style="color:#1e293b;">Nouvelle demande — Nexo Skills</h2>
          <p><strong>Nom :</strong> ${name}</p>
          <p><strong>Email :</strong> <a href="mailto:${email}">${email}</a></p>
          ${phone ? `<p><strong>Téléphone :</strong> ${phone}</p>` : ""}
          ${courseLabel ? `<p><strong>Formation :</strong> ${courseLabel}</p>` : ""}
          ${message ? `<p><strong>Message :</strong></p><p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:8px;">${message}</p>` : ""}
        </div>
      `,
    };

    // Never lose a booking: if the custom sender is refused (for example the
    // domain is not verified), notify the admin from the test sender instead.
    let { error: adminError } = await resend.emails.send({ from: FROM, ...notification });
    if (adminError && FROM !== TEST_FROM) {
      console.error("[contact] expéditeur refusé, nouvel essai:", adminError.message);
      ({ error: adminError } = await resend.emails.send({ from: TEST_FROM, ...notification }));
    }
    if (adminError) {
      console.error("[contact] e-mail admin non envoyé:", adminError.message);
      return NextResponse.json(
        { error: "Votre demande n'a pas pu être envoyée. Contactez-nous sur WhatsApp." },
        { status: 502 },
      );
    }

    const confirmation = isoConfirmationEmail(course, String(name)) ?? {
      subject: "On a bien reçu votre message — Nexo Skills",
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
          <h2 style="color:#1e293b;">Message bien reçu ✓</h2>
          <p>Bonjour ${escapeHtml(String(name))},</p>
          <p>Merci pour votre message. Notre équipe l'a bien reçu et vous répondra dans les <strong>24 heures</strong>.</p>
          <p style="color:#64748b;">L'équipe Nexo Skills</p>
        </div>
      `,
    };

    // Resend returns errors instead of throwing. The request is already
    // recorded, so log the failure without failing the booking.
    const { error: clientError } = await resend.emails.send({
      from: FROM,
      to: email,
      replyTo: "info@nexo-skills.com",
      ...confirmation,
    });
    if (clientError) console.error("[contact] e-mail client non envoyé:", clientError.message);

    console.log("[contact] demande traitée");
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[contact] erreur:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
