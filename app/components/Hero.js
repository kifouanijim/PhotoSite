"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="w-full min-h-screen pt-16 relative overflow-hidden bg-black"
      aria-label="Présentation"
    >
      {/* Subtle noise / gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-black opacity-90" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center min-h-screen">
        <div className="grid md:grid-cols-2 gap-12 items-center w-full py-16">

          {/* Left — text */}
          <div className="space-y-7 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/8 rounded-full border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              <p className="text-xs font-semibold text-gray-300 tracking-widest uppercase">
                Photographie Professionnelle
              </p>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
              Vos Moments,<br />
              <span className="text-gray-400">
                Nos Histoires
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-md leading-relaxed">
              Photographie de qualité professionnelle — mariages, portraits et contenus pour vos réseaux.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://jimkifouani0967f.myportfolio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors group"
              >
                Voir la Galerie
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/8 transition-colors"
              >
                Réserver mon shooting
              </a>
            </div>
          </div>

          {/* Right — image */}
          <div className="relative h-[480px] md:h-[580px] rounded-2xl overflow-hidden border border-white/10">
            <Image
              src="https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/301d2909-32a6-4e6e-848e-599baa8b680a_rw_1920.jpg?h=a5f90cdcfcc23a30df5b756e214d859f"
              alt="Portrait photographié par Photo.Pro"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden="true" />
          </div>

        </div>
      </div>
    </section>
  );
}
