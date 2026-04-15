import Stripe from "stripe";
import { timeSlots } from "@/app/data/services";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date) {
    return Response.json({ error: "Paramètre date manquant." }, { status: 400 });
  }

  try {
    // Récupère toutes les sessions Stripe payées
    const sessions = await stripe.checkout.sessions.list({
      limit: 100,
    });

    // Extrait les créneaux déjà pris pour cette date
    const takenSlots = sessions.data
      .filter(
        (s) =>
          s.payment_status === "paid" &&
          s.metadata?.session_date === date &&
          s.metadata?.session_time
      )
      .map((s) => s.metadata.session_time);

    // Retourne les créneaux disponibles
    const availableSlots = timeSlots.filter(
      (slot) => !takenSlots.includes(slot)
    );

    return Response.json({ availableSlots, takenSlots });
  } catch (error) {
    console.error("Erreur récupération créneaux:", error);
    // En cas d'erreur Stripe, on retourne tous les créneaux
    return Response.json({ availableSlots: timeSlots, takenSlots: [] });
  }
}
