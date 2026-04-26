"use client";

import { serviceCards } from "@/app/data/services";

export default function Services() {
  return (
    <section id="services" className="w-full py-24 bg-black" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-gray-300 text-xs font-semibold tracking-widest uppercase mb-4">
            Prestations
          </span>
          <h2 id="services-heading" className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Nos Services
          </h2>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Des prestations adaptées à chaque moment de votre vie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {serviceCards.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-white/25 hover:bg-white/8 transition-all duration-300 hover:shadow-2xl hover:shadow-black/50"
              >
                <div className={`inline-flex p-3.5 rounded-xl bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`} aria-hidden="true">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm mb-6">{service.description}</p>
                <a
                  href={`/?type=${service.value}#contact`}
                  className="inline-flex items-center text-white/80 font-medium text-sm hover:text-white transition-colors group/link"
                >
                  Réserver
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
