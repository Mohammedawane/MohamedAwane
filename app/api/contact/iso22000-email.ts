const WHATSAPP_URL =
  "https://wa.me/212788521630?text=" +
  encodeURIComponent("Bonjour, je souhaite payer la formation ISO 22000 et garantir ma place pour les 3 séances.");

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Confirmation sent to people who book the free first ISO 22000 session. */
export function iso22000ConfirmationEmail(name: string) {
  return {
    subject: "Votre place est réservée pour le 3 janvier (ISO 22000)",
    text: `Bonjour ${name},

Votre place est réservée pour la première séance gratuite :

Dimanche 3 janvier 2027, de 10h00 à 12h30, sur Google Meet.
Vous recevrez le lien sur WhatsApp.

En 3 jours, apprenez à mettre en place un système ISO 22000, de l'analyse HACCP à la préparation des audits, avec un formateur qui a 16 ans d'expérience terrain.

Après l'examen du 24 janvier, les participants reçus obtiennent un certificat délivré par le cabinet Eco Responsables, à valoriser sur leur CV et LinkedIn.

Formation complète (3, 10 et 17 janvier) : 1450 DH
≈ 87 500 XOF · ≈ 344 000 CDF · ≈ 1 317 000 GNF

Déjà décidé(e) ? Les places sont limitées. Garantissez la vôtre dès aujourd'hui en payant par RIA ou MoneyGram. Écrivez-nous sur WhatsApp pour recevoir les instructions :
${WHATSAPP_URL}

Vous préférez essayer d'abord ? Rendez-vous le 3 janvier, sans engagement.

L'équipe Nexo Skills
WhatsApp : +212 788 521 630`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#1e293b;font-size:16px;line-height:1.6;">
        <p style="margin-top:0;">Bonjour ${escapeHtml(name)},</p>
        <p>Votre place est réservée pour la première séance gratuite :</p>
        <div style="background:#f0fdfa;border-left:4px solid #14b8a6;padding:16px;margin:20px 0;">
          <strong>Dimanche 3 janvier 2027, de 10h00 à 12h30</strong><br>
          Sur Google Meet. Vous recevrez le lien sur WhatsApp.
        </div>
        <p>En 3 jours, apprenez à <strong>mettre en place un système ISO 22000</strong>, de l'analyse HACCP à la préparation des audits, avec un formateur qui a 16 ans d'expérience terrain.</p>
        <p>Après l'examen du 24 janvier, les participants reçus obtiennent un <strong>certificat délivré par le cabinet Eco Responsables</strong>, à valoriser sur leur CV et LinkedIn.</p>
        <div style="border:1px solid #e2e8f0;border-radius:8px;padding:20px;margin:24px 0;text-align:center;">
          Formation complète (3, 10 et 17 janvier)<br>
          <strong style="font-size:26px;color:#1A4A7A;">1450 DH</strong><br>
          <span style="color:#64748b;font-size:14px;">≈ 87 500 XOF · ≈ 344 000 CDF · ≈ 1 317 000 GNF</span>
          <p style="margin:16px 0;"><strong>Déjà décidé(e) ?</strong> Les places sont limitées. Garantissez la vôtre dès aujourd'hui en payant par RIA ou MoneyGram.</p>
          <a href="${WHATSAPP_URL}" style="display:inline-block;background:#15803d;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 28px;border-radius:8px;">Je garantis ma place</a>
          <p style="margin:12px 0 0;color:#64748b;font-size:14px;">Nous vous envoyons les instructions de paiement sur WhatsApp.</p>
        </div>
        <p>Vous préférez essayer d'abord ? Rendez-vous le 3 janvier, sans engagement.</p>
        <p style="color:#64748b;margin-bottom:0;">L'équipe Nexo Skills<br>WhatsApp : +212 788 521 630</p>
      </div>
    `,
  };
}
