import { escapeHtml } from "./iso-email";

/** Confirmation for the free 30-minute English trial. Null for any other course. */
export function englishConfirmationEmail(course: unknown, name: string) {
  if (course !== "anglais-individuel") return null;
  const lines = [
    "Votre demande pour 30 minutes d'anglais gratuites est bien reçue.",
    "Nous vous écrivons sous 24 h sur WhatsApp pour fixer l'heure avec vous. La séance se passe en ligne et se concentre sur vous : nous parlons de votre objectif, nous situons votre niveau, puis nous vous proposons un plan de départ.",
    "Vous pouvez déjà nous envoyer vos disponibilités sur WhatsApp, au +212 788 521 630.",
  ];
  return {
    subject: "Vos 30 minutes d'anglais gratuites",
    text: [`Bonjour ${name},`, ...lines, "À bientôt,\nL'équipe Nexo Skills"].join("\n\n"),
    html: `
      <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222222;">
        <p>Bonjour ${escapeHtml(name)},</p>
        ${lines.map((l) => `<p>${l}</p>`).join("")}
        <p>À bientôt,<br>L'équipe Nexo Skills</p>
      </div>
    `,
  };
}
