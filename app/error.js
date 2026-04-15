"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Erreur application:", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-8xl font-bold text-gray-200 mb-4" aria-hidden="true">!</p>
        <h1 className="text-3xl font-bold text-black mb-4">Une erreur s&apos;est produite</h1>
        <p className="text-gray-600 mb-8">
          Quelque chose s&apos;est mal passé. Vous pouvez réessayer ou retourner à l&apos;accueil.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="px-8 py-4 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
          >
            Réessayer
          </button>
          <Link
            href="/"
            className="px-8 py-4 border-2 border-black text-black rounded-lg font-semibold hover:bg-black hover:text-white transition-colors"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
