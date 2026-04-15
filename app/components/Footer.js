import { Instagram, Facebook, Twitter } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_LOCATION } from "@/app/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              PHOTO<span className="text-gray-500">.</span>PRO
            </h3>
            <p className="text-gray-400 mb-6">
              La photographie professionnelle à votre portée. Captures authentiques et moments précieux.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Suivre Photo.Pro sur Instagram"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Suivre Photo.Pro sur Facebook"
              >
                <Facebook size={20} aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Suivre Photo.Pro sur Twitter"
              >
                <Twitter size={20} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Liens rapides">
            <h4 className="text-lg font-semibold mb-6">Liens Rapides</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#galerie" className="hover:text-white transition-colors">
                  Galerie
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>{CONTACT_LOCATION}</li>
              <li>Disponible 7j/7</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © {currentYear} Photo.Pro — Tous droits réservés. | Photographie Professionnelle
          </p>
        </div>
      </div>
    </footer>
  );
}
