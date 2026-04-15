"use client";

import { serviceCards } from "@/app/data/services";

export default function Services() {
  return (
    <section id="services" className="w-full py-20 bg-black" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 id="services-heading" className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Nos Services
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Des prestations complètes adaptées à vos besoins
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {serviceCards.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 group hover:shadow-xl hover:shadow-gray-900/50"
              >
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`} aria-hidden="true">
                  <Icon className="text-white" size={28} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <a href="#contact" className="inline-flex items-center text-white font-semibold group/link hover:text-gray-300 transition-colors">
                  Réserver mon shooting
                  <span className="ml-2 group-hover/link:translate-x-1 transition-transform" aria-hidden="true">→</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
