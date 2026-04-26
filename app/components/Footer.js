import { Instagram, Facebook, Twitter } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_LOCATION } from "@/app/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          <div>
            <h3 className="text-xl font-bold mb-3 tracking-tight">
              PHOTO<span className="text-gray-600">.</span>PRO
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Photographie professionnelle à votre portée — mariages, portraits et création de contenu.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/15 transition-colors"
                aria-label="Instagram">
                <Instagram size={16} aria-hidden="true" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/15 transition-colors"
                aria-label="Facebook">
                <Facebook size={16} aria-hidden="true" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/15 transition-colors"
                aria-label="Twitter / X">
                <Twitter size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Liens rapides">
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-widest mb-5">Navigation</h4>
            <ul className="space-y-2.5 text-gray-500 text-sm">
              <li><a href="#galerie"  className="hover:text-white transition-colors">Galerie</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#forfaits" className="hover:text-white transition-colors">Forfaits</a></li>
              <li><a href="#contact"  className="hover:text-white transition-colors">Réservation</a></li>
            </ul>
          </nav>

          <div>
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-2.5 text-gray-500 text-sm">
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition-colors">{CONTACT_EMAIL}</a></li>
              <li><a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="hover:text-white transition-colors">{CONTACT_PHONE}</a></li>
              <li>{CONTACT_LOCATION}</li>
              <li className="text-gray-600">Disponible 7j/7</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/8 pt-6">
          <p className="text-center text-gray-600 text-xs">
            © {currentYear} Photo.Pro — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
