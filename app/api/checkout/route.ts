import { NextRequest, NextResponse } from "next/server";
import { PAYABLE, SITE, stripe } from "@/app/lib/payment";

const ipHits = new Map<string, { count: number; reset: number }>();
function rateLimit(ip: string, max = 10, windowMs = 60_000): boolean {
  const now = Date.now();
  const rec = ipHits.get(ip);
  if (!rec || now > rec.reset) {
    ipHits.set(ip, { count: 1, reset: now + windowMs });
    return true;
  }
  if (rec.count >= max) return false;
  rec.count++;
  return true;
}

// Plain HTML form post from the training pages: answers with a redirect to
// Stripe's hosted payment page, so it works without JavaScript.
export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  const course = String(form?.get("course") ?? "");
  const item = Object.hasOwn(PAYABLE, course) ? PAYABLE[course] : null;
  if (!item) return NextResponse.json({ error: "Formation inconnue" }, { status: 400 });

  const back = `${SITE}/fr/paiement-confirme?erreur=1`;
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(ip)) return NextResponse.redirect(back, 303);

  const s = await stripe();
  if (!s) return NextResponse.redirect(back, 303);

  // Prefilled when the visitor comes from the registration form.
  const email = String(form?.get("email") ?? "").trim().slice(0, 200);
  const name = String(form?.get("name") ?? "").trim().slice(0, 120);

  try {
    const session = await s.checkout.sessions.create({
      mode: "payment",
      locale: "fr",
      ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { customer_email: email } : {}),
      line_items: [
        {
          quantity: 1,
          price_data: { currency: item.currency, unit_amount: item.amount, product_data: { name: item.name } },
        },
      ],
      custom_fields: [
        {
          key: "participant",
          label: { type: "custom", custom: "Nom complet du participant" },
          type: "text",
          text: { maximum_length: 120, ...(name ? { default_value: name } : {}) },
        },
      ],
      phone_number_collection: { enabled: true },
      metadata: { course },
      payment_intent_data: { metadata: { course }, description: item.name },
      success_url: `${SITE}/fr/paiement-confirme?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE}/fr/${course}#paiement`,
    });
    if (!session.url) throw new Error("Stripe n'a pas renvoyé d'adresse de paiement");
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    console.error("[checkout]", err instanceof Error ? err.message : err);
    return NextResponse.redirect(back, 303);
  }
}
