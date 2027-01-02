type IsoTraining = {
  name: string;
  session: "séance" | "journée";
  firstSession: string;
  firstSessionShort: string;
  skills: string;
  schedule: string;
};

const TRAININGS: Record<string, IsoTraining> = {
  "iso-22000": {
    name: "ISO 22000",
    session: "séance",
    firstSession: "dimanche 3 janvier 2027, de 10h00 à 12h30",
    firstSessionShort: "3 janvier",
    skills:
      "Pendant la formation, vous apprendrez à mettre en place un système ISO 22000, de l'analyse HACCP à la préparation des audits, avec un formateur qui a 16 ans d'expérience terrain.",
    schedule: "Les séances ont lieu les 3, 10 et 17 janvier, et l'examen le 24 janvier.",
  },
  "iso-45001": {
    name: "ISO 45001",
    session: "journée",
    firstSession: "samedi 9 janvier 2027, de 10h00 à 16h30 (heure du Maroc), avec une pause de 12h30 à 14h00",
    firstSessionShort: "9 janvier",
    skills:
      "Pendant la formation, vous apprendrez à comprendre et à appliquer les exigences de l'ISO 45001, de l'identification des dangers au traitement des incidents, avec un expert qui a formé des cadres de grandes entreprises au Maroc et à l'international.",
    schedule: "Les séances ont lieu les 9, 16 et 23 janvier, et l'examen le 23 janvier.",
  },
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Sign-up to the paid ISO 9001 training: no free session, so payment confirms the place. */
function iso9001Email(name: string) {
  const whatsappUrl =
    "https://wa.me/212788521630?text=" +
    encodeURIComponent("Bonjour, je viens de m'inscrire à la formation ISO 9001:2026 et je souhaite les instructions de paiement.");
  const dates = "dimanches 24 et 31 janvier 2027, de 10h00 à 12h30 et de 14h00 à 16h30 (heure du Maroc, GMT)";
  const place = "en ligne, sur Google Meet. Nous vous enverrons le lien avant la première journée.";
  const exam =
    "L'examen a lieu le 7 février 2027. Les exigences de certification vous seront communiquées avant le début de la formation, conformément à la procédure d'Eco Responsables.";
  const price = "1500 DH (environ 90 000 XOF, 338 000 CDF ou 1 310 000 GNF)";

  return {
    subject: "Votre inscription à la formation ISO 9001:2026",
    text: `Bonjour ${name},

Nous avons bien reçu votre inscription à la formation Lead Implementer ISO 9001:2026.

Dates : ${dates}
Lieu : ${place}

${exam}

La formation coûte ${price}. Votre place est confirmée à la réception du paiement.

Payer par carte bancaire : https://www.nexo-skills.com/fr/iso-9001#paiement
Payer par RIA ou MoneyGram : écrivez-nous sur WhatsApp pour recevoir les instructions :
${whatsappUrl}

À bientôt,
L'équipe Nexo Skills
+212 788 521 630`,
    html: `
      <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222222;">
        <p>Bonjour ${escapeHtml(name)},</p>
        <p>Nous avons bien reçu votre inscription à la formation Lead Implementer ISO 9001:2026.</p>
        <p><strong>Dates :</strong> ${dates}<br>
        <strong>Lieu :</strong> ${place}</p>
        <p>${exam}</p>
        <p>La formation coûte <strong>1500 DH</strong> (environ 90 000 XOF, 338 000 CDF ou 1 310 000 GNF), Votre place est confirmée à la réception du paiement.</p>
        <p><a href="https://www.nexo-skills.com/fr/iso-9001#paiement"><strong>Payer par carte bancaire</strong></a><br>
        Payer par RIA ou MoneyGram : <a href="${whatsappUrl}">écrivez-nous sur WhatsApp</a> pour recevoir les instructions.</p>
        <p>À bientôt,<br>L'équipe Nexo Skills<br>+212 788 521 630</p>
      </div>
    `,
  };
}

/**
 * Confirmation sent to people who book the free first session of an ISO course,
 * or who sign up to ISO 9001, which has no free session.
 * Returns null for any other course.
 * Kept visually plain on purpose: buttons, price boxes and sales wording make
 * Gmail more likely to file it under Promotions.
 */
export function isoConfirmationEmail(course: unknown, name: string) {
  if (course === "iso-9001") return iso9001Email(name);
  const t = typeof course === "string" && Object.hasOwn(TRAININGS, course) ? TRAININGS[course] : null;
  if (!t) return null;

  const whatsappUrl =
    "https://wa.me/212788521630?text=" +
    encodeURIComponent(`Bonjour, je souhaite payer la formation ${t.name} et garantir ma place pour les 3 séances.`);

  return {
    subject: `Votre inscription à la ${t.session} du ${t.firstSessionShort}`,
    text: `Bonjour ${name},

Votre inscription est bien confirmée pour la première ${t.session} ${t.name}, qui est gratuite.

Date : ${t.firstSession}
Lieu : en ligne, sur Google Meet. Nous vous enverrons le lien sur WhatsApp.

${t.skills} ${t.schedule} En cas de réussite, le cabinet Eco Responsables vous délivre votre certificat.

La formation complète coûte 1450 DH (environ 87 500 XOF, 344 000 CDF ou 1 317 000 GNF), à régler par RIA ou MoneyGram.

Si vous souhaitez déjà réserver votre place pour les 3 séances, écrivez-nous sur WhatsApp et nous vous enverrons les instructions de paiement :
${whatsappUrl}

Sinon, vous pourrez décider après la première ${t.session}.

À bientôt,
L'équipe Nexo Skills
+212 788 521 630`,
    html: `
      <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222222;">
        <p>Bonjour ${escapeHtml(name)},</p>
        <p>Votre inscription est bien confirmée pour la première ${t.session} ${t.name}, qui est gratuite.</p>
        <p><strong>Date :</strong> ${t.firstSession}<br>
        <strong>Lieu :</strong> en ligne, sur Google Meet. Nous vous enverrons le lien sur WhatsApp.</p>
        <p>${t.skills} ${t.schedule} En cas de réussite, le cabinet Eco Responsables vous délivre votre certificat.</p>
        <p>La formation complète coûte <strong>1450 DH</strong> (environ 87 500 XOF, 344 000 CDF ou 1 317 000 GNF), à régler par RIA ou MoneyGram.</p>
        <p>Si vous souhaitez déjà réserver votre place pour les 3 séances, <a href="${whatsappUrl}">écrivez-nous sur WhatsApp</a> et nous vous enverrons les instructions de paiement. Sinon, vous pourrez décider après la première ${t.session}.</p>
        <p>À bientôt,<br>L'équipe Nexo Skills<br>+212 788 521 630</p>
      </div>
    `,
  };
}
