"use client";

import { Heart, Sparkles, Zap } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Heart,
      title: "Mariages",
      description: "Capturez la magie de votre jour spécial avec notre expertise en photographie de mariage. Chaque moment, chaque émotion préservée.",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Sparkles,
      title: "Portraits Personnels",
      description: "Des séances de portrait professionnelles en studio ou en extérieur. Pour votre book, professionnel ou personnel.",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: Zap,
      title: "Événements",
      description: "Couverture complète de vos événements corporatifs, sociaux et privés. Une équipe dynamique et réactive.",
      color: "from-orange-500 to-amber-500"
    }
  ];

  return (
    <section id="services" className="w-full py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Nos Services
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Des prestations complètes adaptées à vos besoins
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 group hover:shadow-xl hover:shadow-gray-900/50"
              >
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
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
                  <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
