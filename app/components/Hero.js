"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full min-h-screen pt-16 relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black" aria-label="Présentation">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gray-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gray-700 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-gray-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center min-h-screen">
        <div className="grid md:grid-cols-2 gap-12 items-center w-full">
          {/* Left side - Text */}
          <div className="space-y-6 z-10">
            <div className="inline-block px-4 py-2 bg-gray-800 rounded-full border border-gray-700">
              <p className="text-sm font-medium text-gray-300">
                <span aria-hidden="true">✨</span> Photographie Professionnelle
              </p>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
              Vos Moments,<br />
              <span
                className="bg-gradient-to-r from-gray-300 to-gray-100 bg-clip-text text-transparent"
                style={{ textShadow: "none" }}
              >
                Nos Histoires
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
              Découvrez une photographie de qualité professionnelle qui capture l&apos;essence de vos plus beaux moments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <a
                href="https://jimkifouani0967f.myportfolio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors group"
              >
                Découvrir la Galerie
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors"
              >
                Réserver mon shooting
              </a>
            </div>
          </div>

          {/* Right side - Gallery Image */}
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700">
            <Image
              src="https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/301d2909-32a6-4e6e-848e-599baa8b680a_rw_1920.jpg?h=a5f90cdcfcc23a30df5b756e214d859f"
              alt="Portrait de mariés photographié par Photo.Pro à Paris"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
