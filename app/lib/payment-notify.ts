import "server-only";
import type Stripe from "stripe";
import { formatAmount, PAYABLE, stripe } from "./payment";

const TEST_FROM = "Nexo Skills <onboarding@resend.dev>";
const FROM = process.env.RESEND_FROM || TEST_FROM;

function escapeHtml(v: string): string {
  return v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export type PaidSession = {
  course: string;
  title: string;
  name: string;
  email: string;
  amount: string;
};

/** Reads a Checkout Session; returns its details only when it is paid. */
export async function paidSession(id: string): Promise<{ session: Stripe.Checkout.Session; paid: PaidSession } | null> {
  const s = await stripe();
  if (!s || !/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) return null;
  const session = await s.checkout.sessions.retrieve(id).catch(() => null);
  if (!session || session.payment_status !== "paid") return null;
  const course = session.metadata?.course ?? "";
  const participant = (session.custom_fields as { key: string; text?: { value?: string | null } | null }[] | undefined)?.find((f) => f.key === "participant")?.text?.value ?? "";
  return {
    session,
    paid: {
      course,
      title: PAYABLE[course]?.name ?? "Formation Nexo Skills",
      name: participant || session.customer_details?.name || "",
      email: session.customer_details?.email ?? "",
      amount: formatAmount(session.amount_total, session.currency),
    },
  };
}

/**
 * Emails the team and the participant, and updates the sheet, once per payment:
 * the PaymentIntent keeps a "notified" flag, so reloading the page sends nothing.
 */
export async function notifyOnce(session: Stripe.Checkout.Session, p: PaidSession) {
  const s = await stripe();
  const piId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
  if (!s || !piId) return;
  const pi = await s.paymentIntents.retrieve(piId);
  if (pi.metadata?.notified === "1") return;
  // If the key may not write PaymentIntents, still notify: a duplicate email
  // is better than a payment nobody hears about.
  await s.paymentIntents
    .update(piId, { metadata: { notified: "1" } })
    .catch((err: unknown) => console.error("[paiement] drapeau non enregistré:", err instanceof Error ? err.message : err));

  const phone = session.customer_details?.phone ?? "";
  await Promise.all([sendEmails(p, phone), recordPayment(p, phone)]);
}

async function sendEmails(p: PaidSession, phone: string) {
  if (!process.env.RESEND_API_KEY) return;
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const admin = process.env.CONTACT_EMAIL ?? "info@nexo-skills.com";
  const h = escapeHtml;

  const { error: adminError } = await resend.emails.send({
    from: FROM,
    to: admin,
    subject: `Paiement reçu : ${p.amount} — ${p.title} — ${p.name || p.email}`,
    text: `Paiement par carte reçu.\n\nFormation : ${p.title}\nParticipant : ${p.name}\nEmail : ${p.email}\nTéléphone : ${phone}\nMontant : ${p.amount}`,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;">
      <h2 style="margin:0 0 12px;">Paiement par carte reçu ✓</h2>
      <p><b>Formation :</b> ${h(p.title)}<br><b>Participant :</b> ${h(p.name)}<br><b>Email :</b> ${h(p.email)}<br>
      <b>Téléphone :</b> ${h(phone)}<br><b>Montant :</b> ${h(p.amount)}</p></div>`,
  });
  if (adminError) console.error("[paiement] email équipe non envoyé:", adminError.message);

  if (!p.email) return;
  const hello = p.name ? `Bonjour ${p.name},` : "Bonjour,";
  const { error: clientError } = await resend.emails.send({
    from: FROM,
    to: p.email,
    replyTo: "info@nexo-skills.com",
    subject: `Paiement reçu : ${p.title}`,
    text: `${hello}\n\nNous avons bien reçu votre paiement de ${p.amount} pour la formation ${p.title}. Votre inscription est confirmée.\n\nLe reçu de Stripe vous est envoyé séparément. Pour toute question, répondez simplement à cet email ou écrivez-nous sur WhatsApp : +212 788 521 630.\n\nÀ très bientôt,\nL'équipe Nexo Skills`,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222;">
      <p>${h(hello)}</p>
      <p>Nous avons bien reçu votre paiement de <b>${h(p.amount)}</b> pour la formation <b>${h(p.title)}</b>. Votre inscription est confirmée.</p>
      <p>Pour toute question, répondez simplement à cet email ou écrivez-nous sur WhatsApp : +212 788 521 630.</p>
      <p>À très bientôt,<br>L'équipe Nexo Skills</p></div>`,
  });
  if (clientError) console.error("[paiement] email participant non envoyé:", clientError.message);
}

/** Sheet: the Apps Script marks the row "Payé" (the row is added if the email is new). */
async function recordPayment(p: PaidSession, phone: string) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url || !Object.hasOwn(PAYABLE, p.course)) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "paiement",
        course: p.course,
        email: p.email.trim().toLowerCase(),
        name: p.name,
        phone,
        amount: PAYABLE[p.course].amount / 100,
        source: "Site web",
        message: "Paiement par carte",
      }),
      signal: AbortSignal.timeout(25_000),
    });
    const result = await res.json().catch(() => null);
    if (!result?.ok) console.error("[paiement] la feuille a refusé:", result?.error);
  } catch (err) {
    console.error("[paiement] feuille injoignable:", err);
  }
}
