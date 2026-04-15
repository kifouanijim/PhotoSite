"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#galerie", label: "Galerie" },
    { href: "#services", label: "Services" }
  ];

  return (
    <nav className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm" aria-label="Navigation principale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-black tracking-tight" aria-label="Photo.Pro — Accueil">
              PHOTO<span className="text-gray-400">.</span>PRO
            </a>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-black transition-colors font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition-colors font-medium text-sm">
              Réserver mon shooting
            </a>
          </div>

          {/* Menu Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-black"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        <div
          id="mobile-menu"
          className={`md:hidden pb-4 ${isOpen ? "block" : "hidden"}`}
          aria-hidden={!isOpen}
        >
          <div className="space-y-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="block w-full text-center px-3 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors mt-2 font-medium">
              Réserver mon shooting
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
