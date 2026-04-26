import nodemailer from "nodemailer";

const sessionTypeLabels = {
  wedding:   "Mariage",
  personal:  "Portrait Perso",
  boost:     'Forfait "Boost" — 2 séances/mois',
  influence: 'Forfait "Influence" — 4 séances/mois',
  expert:    'Forfait "Expert" — 8h/mois',
};

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatAmount(amountInCents) {
  if (!amountInCents) return "—";
  return (amountInCents / 100).toFixed(2).replace(".", ",") + " €";
}

function buildEmailHtml({ clientName, clientEmail, sessionType, sessionDate, sessionTime, amountPaid, details }) {
  const sessionLabel = sessionTypeLabels[sessionType] || sessionType;
  const formattedDate = formatDate(sessionDate);
  const formattedAmount = formatAmount(amountPaid);

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Confirmation de réservation — Photo.Pro</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background-color:#000000;padding:36px 40px;border-radius:12px 12px 0 0;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:bold;letter-spacing:2px;">
                PHOTO<span style="color:#888888;">.</span>PRO
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color:#ffffff;padding:40px;border-radius:0 0 12px 12px;">

              <!-- Titre confirmation -->
              <div style="text-align:center;margin-bottom:32px;">
                <div style="display:inline-block;background-color:#f0fdf4;border:2px solid #86efac;border-radius:50%;width:64px;height:64px;line-height:64px;text-align:center;margin-bottom:16px;">
                  <span style="font-size:28px;">✓</span>
                </div>
                <h2 style="margin:0 0 8px;font-size:24px;color:#111827;">Réservation confirmée !</h2>
                <p style="margin:0;color:#6b7280;font-size:16px;">
                  Merci <strong>${clientName}</strong>, votre acompte a bien été reçu.
                </p>
              </div>

              <!-- Récapitulatif -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9fafb;border-radius:10px;padding:24px;margin-bottom:28px;">
                <tr>
                  <td colspan="2" style="padding-bottom:16px;border-bottom:1px solid #e5e7eb;margin-bottom:16px;">
                    <p style="margin:0;font-size:14px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:1px;">
                      Récapitulatif de votre réservation
                    </p>
                  </td>
                </tr>
                <tr><td height="16"></td></tr>

                <tr>
                  <td style="padding:8px 0;color:#6b7280;font-size:14px;width:40%;">Client</td>
                  <td style="padding:8px 0;color:#111827;font-size:14px;font-weight:600;">${clientName}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#6b7280;font-size:14px;">Email</td>
                  <td style="padding:8px 0;color:#111827;font-size:14px;font-weight:600;">${clientEmail}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#6b7280;font-size:14px;">Type de séance</td>
                  <td style="padding:8px 0;color:#111827;font-size:14px;font-weight:600;">${sessionLabel}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#6b7280;font-size:14px;">Date</td>
                  <td style="padding:8px 0;color:#111827;font-size:14px;font-weight:600;text-transform:capitalize;">${formattedDate}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#6b7280;font-size:14px;">Heure</td>
                  <td style="padding:8px 0;color:#111827;font-size:14px;font-weight:600;">${sessionTime || "—"}</td>
                </tr>
                ${details ? `
                <tr>
                  <td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top;">Détails</td>
                  <td style="padding:8px 0;color:#111827;font-size:14px;">${details}</td>
                </tr>` : ""}
              </table>

              <!-- Acompte payé -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:20px;margin-bottom:28px;">
                <tr>
                  <td style="color:#166534;font-size:15px;font-weight:600;">Acompte réglé</td>
                  <td style="text-align:right;color:#15803d;font-size:22px;font-weight:700;">${formattedAmount}</td>
                </tr>
              </table>

              <!-- Clause non remboursable -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#fffbeb;border:1px solid #fcd34d;border-radius:10px;padding:16px;margin-bottom:28px;">
                <tr>
                  <td>
                    <p style="margin:0;color:#92400e;font-size:13px;">
                      ⚠️ <strong>Rappel :</strong> Cet acompte est non remboursable en cas d'annulation de votre part.
                      Il sera déduit du montant total lors du règlement final de votre séance.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Prochaines étapes -->
              <p style="color:#374151;font-size:15px;margin:0 0 8px;">
                <strong>Et maintenant ?</strong>
              </p>
              <p style="color:#6b7280;font-size:14px;line-height:1.6;margin:0 0 32px;">
                Nous vous contacterons dans les <strong>24 heures</strong> pour confirmer tous les détails de votre séance.
                N'hésitez pas à nous répondre directement à cet email si vous avez des questions.
              </p>

              <!-- CTA -->
              <div style="text-align:center;">
                <a href="${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}"
                   style="display:inline-block;background-color:#000000;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:600;font-size:15px;">
                  Retour au site
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 0;text-align:center;">
              <p style="margin:0;color:#9ca3af;font-size:12px;">
                © ${new Date().getFullYear()} Photo.Pro — Photographie Professionnelle, Paris
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export async function sendConfirmationEmail({ clientName, clientEmail, sessionType, sessionDate, sessionTime, amountPaid, details }) {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT || "465"),
    secure: process.env.EMAIL_PORT === "465" || !process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const html = buildEmailHtml({ clientName, clientEmail, sessionType, sessionDate, sessionTime, amountPaid, details });

  await transporter.sendMail({
    from: `"Photo.Pro" <${process.env.EMAIL_USER}>`,
    to: clientEmail,
    subject: `✅ Réservation confirmée — ${sessionTypeLabels[sessionType] || sessionType} le ${formatDate(sessionDate)} à ${sessionTime}`,
    html,
  });
}
