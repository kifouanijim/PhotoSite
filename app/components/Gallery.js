"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { services, galleryCategories } from "@/app/data/services";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServices = services.filter(
    (service) => activeCategory === "all" || service.category === activeCategory
  );

  return (
    <section id="galerie" className="w-full py-24 bg-white" aria-labelledby="gallery-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-500 text-xs font-semibold tracking-widest uppercase mb-4">
            Portfolio
          </span>
          <h2 id="gallery-heading" className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
            Notre Galerie
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Explorez nos réalisations et découvrez l&apos;univers visuel de Photo.Pro
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12" role="group" aria-label="Filtrer par catégorie">
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.value)}
              aria-pressed={activeCategory === category.value}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category.value
                  ? "bg-black text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                href={`/galerie/${service.slug}`}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 hover:border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300"
                aria-label={`Voir la galerie ${service.title}`}
              >
                <div className="relative h-64 md:h-72 overflow-hidden bg-gray-100">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 z-10 flex items-end p-6">
                    <span className="text-white font-semibold text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Voir Plus →
                    </span>
                  </div>
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={`Photographie ${service.title} — Photo.Pro`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                      <span className="text-5xl opacity-30" aria-hidden="true">📸</span>
                    </div>
                  )}
                </div>
                <div className="p-5 bg-white">
                  <h3 className="text-base font-semibold text-black mb-1">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-snug">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 flex flex-col items-center gap-4">
            <span className="text-5xl opacity-20" aria-hidden="true">🔍</span>
            <p className="text-gray-600 text-lg font-medium">Aucune photo dans cette catégorie</p>
            <button
              onClick={() => setActiveCategory("all")}
              className="mt-2 px-6 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-900 transition-colors"
            >
              Voir toutes les photos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
