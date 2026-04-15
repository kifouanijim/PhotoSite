import Stripe from "stripe";
import { depositAmounts } from "@/app/data/services";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, sessionType, date, time, details } = body;

    if (!name || !email || !sessionType || !date || !time) {
      return Response.json(
        { error: "Tous les champs obligatoires doivent être remplis." },
        { status: 400 }
      );
    }

    const deposit = depositAmounts[sessionType];
    if (!deposit) {
      return Response.json(
        { error: "Type de séance invalide." },
        { status: 400 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: deposit.description,
              description:
                "⚠️ Acompte non remboursable en cas d'annulation. " +
                "Cet acompte confirme votre réservation et sera déduit du montant total.",
            },
            unit_amount: deposit.amount,
          },
          quantity: 1,
        },
      ],
      metadata: {
        client_name: name,
        client_email: email,
        session_type: sessionType,
        session_date: date,
        session_time: time,
        details: details || "",
      },
      payment_intent_data: {
        description: `Acompte réservation ${sessionType} — ${name} — ${date} à ${time}`,
        metadata: {
          client_name: name,
          client_email: email,
          session_type: sessionType,
          session_date: date,
          session_time: time,
        },
      },
      success_url: `${baseUrl}/paiement/succes?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/paiement/annulation`,
      locale: "fr",
    });

    return Response.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return Response.json(
      { error: "Erreur lors de la création du paiement. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
