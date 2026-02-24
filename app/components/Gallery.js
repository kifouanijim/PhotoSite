"use client";

import { useState } from "react";
import { services, galleryCategories } from "@/app/data/services";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServices = services.filter(
    (service) => activeCategory === "all" || service.category === activeCategory
  );

  return (
    <section id="galerie" className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
            Notre Galerie
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explorez nos meilleures réalisations et découvrez le style unique de notre photographie
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.value)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.value
                  ? "bg-black text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-72 bg-gradient-to-br from-gray-300 to-gray-400 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1">
                      {service.title}
                    </h3>
                    <p className="text-gray-200 text-sm">{service.description}</p>
                  </div>
                </div>

                {/* Placeholder for image */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                  <span className="text-5xl opacity-40">📸</span>
                </div>
              </div>

              {/* Card content */}
              <div className="p-6 bg-white">
                <h3 className="text-lg font-semibold text-black mb-2 group-hover:text-gray-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>
                <button className="w-full bg-gray-100 text-black py-2 rounded-lg font-medium hover:bg-black hover:text-white transition-colors">
                  Voir Plus
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">
              Aucune photographie dans cette catégorie
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
