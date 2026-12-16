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

/**
 * Confirmation sent to people who book the free first ISO 22000 session.
 * Kept visually plain on purpose: buttons, price boxes and sales wording make
 * Gmail more likely to file it under Promotions.
 */
export function iso22000ConfirmationEmail(name: string) {
  return {
    subject: "Votre inscription à la séance du 3 janvier",
    text: `Bonjour ${name},

Votre inscription est bien confirmée pour la première séance ISO 22000, qui est gratuite.

Date : dimanche 3 janvier 2027, de 10h00 à 12h30
Lieu : en ligne, sur Google Meet. Je vous enverrai le lien sur WhatsApp.

Pendant la formation, vous apprendrez à mettre en place un système ISO 22000, de l'analyse HACCP à la préparation des audits, avec un formateur qui a 16 ans d'expérience terrain. Les séances ont lieu les 3, 10 et 17 janvier, et l'examen le 24 janvier. En cas de réussite, le cabinet Eco Responsables vous délivre votre certificat.

La formation complète coûte 1450 DH (environ 87 500 XOF, 344 000 CDF ou 1 317 000 GNF), à régler par RIA ou MoneyGram.

Si vous souhaitez déjà réserver votre place pour les 3 séances, écrivez-moi sur WhatsApp et je vous enverrai les instructions de paiement :
${WHATSAPP_URL}

Sinon, vous pourrez décider après la première séance.

Avez-vous déjà travaillé avec l'ISO 22000 ou le HACCP ? Répondez-moi simplement à cet e-mail.

À bientôt,
Mohammed
Nexo Skills, +212 788 521 630`,
    html: `
      <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222222;">
        <p>Bonjour ${escapeHtml(name)},</p>
        <p>Votre inscription est bien confirmée pour la première séance ISO 22000, qui est gratuite.</p>
        <p><strong>Date :</strong> dimanche 3 janvier 2027, de 10h00 à 12h30<br>
        <strong>Lieu :</strong> en ligne, sur Google Meet. Je vous enverrai le lien sur WhatsApp.</p>
        <p>Pendant la formation, vous apprendrez à mettre en place un système ISO 22000, de l'analyse HACCP à la préparation des audits, avec un formateur qui a 16 ans d'expérience terrain. Les séances ont lieu les 3, 10 et 17 janvier, et l'examen le 24 janvier. En cas de réussite, le cabinet Eco Responsables vous délivre votre certificat.</p>
        <p>La formation complète coûte <strong>1450 DH</strong> (environ 87 500 XOF, 344 000 CDF ou 1 317 000 GNF), à régler par RIA ou MoneyGram.</p>
        <p>Si vous souhaitez déjà réserver votre place pour les 3 séances, <a href="${WHATSAPP_URL}">écrivez-moi sur WhatsApp</a> et je vous enverrai les instructions de paiement. Sinon, vous pourrez décider après la première séance.</p>
        <p>Avez-vous déjà travaillé avec l'ISO 22000 ou le HACCP ? Répondez-moi simplement à cet e-mail.</p>
        <p>À bientôt,<br>Mohammed<br>Nexo Skills, +212 788 521 630</p>
      </div>
    `,
  };
}
