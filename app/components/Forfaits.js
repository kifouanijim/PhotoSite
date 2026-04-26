"use client";

import { Check } from "lucide-react";
import { forfaitCards } from "@/app/data/services";

export default function Forfaits() {
  return (
    <section id="forfaits" className="w-full py-24 bg-white" aria-labelledby="forfaits-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold tracking-widest uppercase mb-4">
            Création de Contenu
          </span>
          <h2 id="forfaits-heading" className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
            Forfaits Mensuels
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Alimentez vos réseaux sociaux avec du contenu pro — engagement minimum 3 mois.
          </p>
        </div>

        <p className="text-center text-sm text-gray-400 mb-14">
          ~15 photos retouchées livrées par heure de shooting · Studio disponible sur option (+50 €) · Report d'heures non utilisées limité à 1 mois
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {forfaitCards.map((forfait) => {
            const Icon = forfait.icon;
            const isPopular = !!forfait.tag;
            return (
              <div
                key={forfait.value}
                className={`relative flex flex-col rounded-2xl border transition-all duration-300 hover:shadow-2xl ${
                  isPopular
                    ? "border-black shadow-xl scale-[1.02] bg-black text-white"
                    : "border-gray-200 bg-white text-black hover:border-gray-400"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold rounded-full border border-gray-200 shadow whitespace-nowrap">
                    {forfait.tag}
                  </div>
                )}

                <div className="p-8">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${forfait.color} mb-5`}>
                    <Icon className="text-white" size={22} />
                  </div>

                  <h3 className={`text-xl font-bold mb-1 ${isPopular ? "text-white" : "text-black"}`}>
                    {forfait.title}
                  </h3>
                  <p className={`text-sm mb-3 ${isPopular ? "text-gray-400" : "text-gray-500"}`}>
                    {forfait.subtitle}
                  </p>
                  <p className={`text-sm leading-relaxed mb-5 ${isPopular ? "text-gray-300" : "text-gray-500"}`}>
                    {forfait.description}
                  </p>

                  <div className="mb-2">
                    <span className={`text-5xl font-extrabold tracking-tight ${isPopular ? "text-white" : "text-black"}`}>
                      {forfait.price} €
                    </span>
                    <span className={`text-sm ml-1 ${isPopular ? "text-gray-400" : "text-gray-500"}`}>/mois</span>
                  </div>

                  <div className="flex items-center gap-3 mb-8">
                    <span className={`text-xs ${isPopular ? "text-gray-400" : "text-gray-400"}`}>
                      {forfait.pricePerHour}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isPopular ? "bg-white/10 text-gray-300" : "bg-gray-100 text-gray-600"
                    }`}>
                      {forfait.saving}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {forfait.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          className={`flex-shrink-0 mt-0.5 ${isPopular ? "text-white" : "text-black"}`}
                        />
                        <span className={`text-sm leading-snug ${isPopular ? "text-gray-300" : "text-gray-600"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`/?type=${forfait.value}#contact`}
                    className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      isPopular
                        ? "bg-white text-black hover:bg-gray-100"
                        : "bg-black text-white hover:bg-gray-900"
                    }`}
                  >
                    Commencer ce forfait
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
