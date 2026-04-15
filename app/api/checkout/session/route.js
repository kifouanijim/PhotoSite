import Stripe from "stripe";
import { sendConfirmationEmail } from "@/app/lib/sendConfirmationEmail";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Évite d'envoyer l'email deux fois si la page est rechargée
const emailsSent = new Set();

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId) {
    return Response.json({ error: "session_id manquant." }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    const booking = {
      clientName: session.metadata?.client_name,
      clientEmail: session.metadata?.client_email,
      sessionType: session.metadata?.session_type,
      sessionDate: session.metadata?.session_date,
      sessionTime: session.metadata?.session_time,
      details: session.metadata?.details,
      amountPaid: session.amount_total,
      paymentStatus: session.payment_status,
    };

    // Envoi email de confirmation (une seule fois par session)
    if (session.payment_status === "paid" && !emailsSent.has(sessionId)) {
      emailsSent.add(sessionId);
      try {
        await sendConfirmationEmail(booking);
      } catch (emailError) {
        // On log l'erreur mais on ne bloque pas la page de succès
        console.error("Erreur envoi email confirmation:", emailError);
      }
    }

    return Response.json(booking);
  } catch (error) {
    console.error("Stripe session retrieval error:", error);
    return Response.json({ error: "Session introuvable." }, { status: 404 });
  }
}
