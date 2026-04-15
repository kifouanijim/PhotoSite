import Link from "next/link";

export const metadata = {
  title: "Paiement annulé",
  description: "Votre paiement a été annulé. Votre réservation n'a pas été confirmée.",
};

export default function CancelPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-20 pb-16">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full">
            <span className="text-4xl" aria-hidden="true">↩</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-black">Paiement annulé</h1>
            <p className="text-gray-600">
              Vous avez annulé le paiement. Votre réservation n&apos;a pas été confirmée
              et aucun montant n&apos;a été débité.
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 text-left space-y-2">
            <p className="text-sm font-semibold text-gray-800">Vous souhaitez réessayer ?</p>
            <p className="text-sm text-gray-600">
              Revenez au formulaire pour compléter votre réservation.
              L&apos;acompte est nécessaire pour confirmer votre date.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/#contact"
              className="w-full py-4 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors text-center"
            >
              Réessayer la réservation
            </Link>
            <Link
              href="/"
              className="w-full py-3 border-2 border-gray-200 text-gray-700 rounded-lg font-medium hover:border-gray-400 transition-colors text-center"
            >
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
