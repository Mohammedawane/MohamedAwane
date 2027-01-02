import "server-only";
import type Stripe from "stripe";

// Card payment through Stripe Checkout. The site creates the Checkout Session,
// Stripe hosts the payment page, and /fr/paiement-confirme records the payment.

export const SITE = "https://www.nexo-skills.com";

export const PAYABLE: Record<string, { name: string; amount: number; currency: string; label: string }> = {
  "iso-22000": {
    name: "Formation Lead Implementer ISO 22000:2018 – Janvier 2027",
    // MAD has two decimals in Stripe: 1 450,00 DH.
    amount: 145000,
    currency: "mad",
    label: "1 450 DH",
  },
  "iso-9001": {
    name: "Formation Lead Implementer ISO 9001:2026 – Janvier 2027",
    amount: 150000,
    currency: "mad",
    label: "1 500 DH",
  },
  "iso-45001": {
    name: "Formation ISO 45001:2018 – Janvier 2027",
    amount: 145000,
    currency: "mad",
    label: "1 450 DH",
  },
};

let client: Stripe | null = null;

export async function stripe(): Promise<Stripe | null> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!client) {
    const { default: StripeLib } = await import("stripe");
    client = new StripeLib(key);
  }
  return client;
}

export function formatAmount(amount: number | null, currency: string | null): string {
  if (amount == null) return "";
  return `${(amount / 100).toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ${(currency ?? "").toUpperCase()}`;
}
