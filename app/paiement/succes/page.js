"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Calendar, Clock, User, Camera, Mail } from "lucide-react";
import { Suspense } from "react";

const sessionTypeLabels = {
  wedding: "Mariage",
  personal: "Portrait Perso",
  event: "Événement Social",
};

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!sessionId) {
      setError(true);
      setLoading(false);
      return;
    }

    fetch(`/api/checkout/session?session_id=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(true);
        } else {
                setBooking(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [sessionId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Confirmation en cours...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="text-center max-w-md mx-auto py-20 px-4">
        <p className="text-gray-600 mb-6">
          Impossible de récupérer les détails de votre réservation.
          Si vous avez été débité, votre réservation est bien enregistrée —
          vous recevrez un email de confirmation.
        </p>
        <Link href="/" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors">
          ← Retour à l&apos;accueil
        </Link>
      </div>
    );
  }

  const formattedDate = booking.sessionDate
    ? new Date(booking.sessionDate).toLocaleDateString("fr-FR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const amountPaid = booking.amountPaid
    ? (booking.amountPaid / 100).toFixed(2).replace(".", ",") + " €"
    : null;

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      {/* Success header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <CheckCircle className="text-green-600" size={44} aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold text-black mb-2">Réservation confirmée !</h1>
        <p className="text-gray-600">
          Merci {booking.clientName} ! Votre acompte a bien été reçu.
        </p>
      </div>

      {/* Booking details card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 space-y-5 mb-8">
        <h2 className="text-lg font-semibold text-black border-b border-gray-100 pb-4">
          Récapitulatif de votre réservation
        </h2>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <User size={18} className="text-gray-500 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Client</p>
              <p className="font-medium text-gray-900">{booking.clientName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail size={18} className="text-gray-500 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
              <p className="font-medium text-gray-900">{booking.clientEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Camera size={18} className="text-gray-500 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Type de séance</p>
              <p className="font-medium text-gray-900">
                {sessionTypeLabels[booking.sessionType] || booking.sessionType}
              </p>
            </div>
          </div>

          {formattedDate && (
            <div className="flex items-center gap-3">
              <Calendar size={18} className="text-gray-500 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Date souhaitée</p>
                <p className="font-medium text-gray-900 capitalize">{formattedDate}</p>
              </div>
            </div>
          )}

          {booking.sessionTime && (
            <div className="flex items-center gap-3">
              <Clock size={18} className="text-gray-500 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Heure souhaitée</p>
                <p className="font-medium text-gray-900">{booking.sessionTime}</p>
              </div>
            </div>
          )}
        </div>

        {amountPaid && (
          <div className="flex items-center justify-between bg-green-50 rounded-xl px-5 py-4 mt-4">
            <span className="text-green-800 font-medium">Acompte réglé</span>
            <span className="text-2xl font-bold text-green-700">{amountPaid}</span>
          </div>
        )}
      </div>

      {/* Next steps */}
      <div className="bg-gray-50 rounded-xl p-6 mb-8 space-y-3">
        <h3 className="font-semibold text-gray-900">Et maintenant ?</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold mt-0.5" aria-hidden="true">✓</span>
            Un email de confirmation a été envoyé à <strong>{booking.clientEmail}</strong>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold mt-0.5" aria-hidden="true">✓</span>
            Nous vous contacterons sous 24h pour confirmer les détails de votre séance
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400 font-bold mt-0.5" aria-hidden="true">→</span>
            L&apos;acompte sera déduit du montant total lors du règlement final
          </li>
        </ul>
      </div>

      <div className="text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
        >
          ← Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-20 pb-16">
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <SuccessContent />
      </Suspense>
    </main>
  );
}
