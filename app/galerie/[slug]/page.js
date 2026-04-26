import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/app/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Page introuvable",
    };
  }

  return {
    title: service.title,
    description: service.detailDescription || service.description,
    openGraph: {
      title: `${service.title} | Photo.Pro`,
      description: service.detailDescription || service.description,
      images: service.detailImage
        ? [
            {
              url: service.detailImage,
              width: 1920,
              height: 1080,
              alt: service.title,
            },
          ]
        : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Photo.Pro`,
      description: service.detailDescription || service.description,
      images: service.detailImage ? [service.detailImage] : [],
    },
  };
}

export default async function GalerieDetailPage({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white pt-24 pb-16">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#galerie"
          className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-black mb-8 transition-colors"
        >
          ← Retour à la galerie
        </Link>

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-black tracking-tight mb-3">
            {service.title}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            {service.description}
          </p>
        </header>

        <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 mb-8">
          {service.detailImage ? (
            <div className="relative h-80 md:h-[520px]">
              <Image
                src={service.detailImage}
                alt={`Photographie de ${service.title} — Photo.Pro`}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="h-80 md:h-[520px] flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 gap-4">
              <span className="text-5xl opacity-30" aria-hidden="true">📷</span>
              <p className="text-center text-gray-500 px-6">
                Images à venir pour la catégorie {service.title}.
              </p>
            </div>
          )}
        </div>

        <article className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-black mb-4">Description</h2>
          <div className="text-gray-700 leading-relaxed space-y-3">
            {(service.detailDescription || service.description)
              .split("\n")
              .map((line, i) =>
                line.trim() === "" ? null : (
                  <p key={i} className={line.startsWith("·") ? "pl-4 text-gray-600" : ""}>
                    {line}
                  </p>
                )
              )}
          </div>
        </article>

        <div className="mt-10 text-center">
          <a
            href={`/?type=${service.category}#contact`}
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-900 transition-colors"
          >
            Réserver ce type de séance
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
