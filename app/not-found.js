import Link from "next/link";

export const metadata = {
  title: "Page introuvable",
  description: "La page que vous cherchez n'existe pas.",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-8xl font-bold text-gray-200 mb-4" aria-hidden="true">404</p>
        <h1 className="text-3xl font-bold text-black mb-4">Page introuvable</h1>
        <p className="text-gray-600 mb-8">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
        >
          ← Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
