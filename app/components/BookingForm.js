"use client";

import { useState } from "react";
import { CheckCircle, Mail, Calendar, User, Camera } from "lucide-react";
import { galleryCategories } from "@/app/data/services";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    sessionType: "wedding",
    date: "",
    details: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('https://formspree.io/f/mbldlygv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsLoading(false);
        setSubmitted(true);

        // Réinitialiser le formulaire après 3 secondes
        setTimeout(() => {
          setFormData({
            name: "",
            email: "",
            sessionType: "wedding",
            date: "",
            details: ""
          });
          setSubmitted(false);
        }, 3000);
      } else {
        throw new Error('Erreur lors de l\'envoi');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setIsLoading(false);
      alert('Une erreur s\'est produite lors de l\'envoi du formulaire. Veuillez réessayer.');
    }
  };

  const sessionOptions = galleryCategories.filter((cat) => cat.value !== "all");

  return (
    <section id="contact" className="w-full py-20 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
            Réserver mon shooting
          </h2>
          <p className="text-xl text-gray-600">
            Complétez le formulaire ci-dessous pour planifier votre photographie
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Success Message */}
          {submitted && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 flex items-start gap-4 border-l-4 border-green-500">
              <CheckCircle className="text-green-500 flex-shrink-0" size={28} />
              <div>
                <h3 className="font-bold text-green-900 text-lg mb-1">
                  Réservation Confirmée!
                </h3>
                <p className="text-green-700">
                  Merci {formData.name}! Nous vous contacterons à {formData.email} pour confirmer votre séance.
                </p>
              </div>
            </div>
          )}

          {/* Form */}
          {!submitted && (
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                  <User size={18} className="text-gray-600" />
                  Nom Complet
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Jean Dupont"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                  <Mail size={18} className="text-gray-600" />
                  Adresse Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="jean@exemple.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Session Type */}
              <div>
                <label htmlFor="sessionType" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                  <Camera size={18} className="text-gray-600" />
                  Type de Séance
                </label>
                <select
                  id="sessionType"
                  name="sessionType"
                  value={formData.sessionType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white text-gray-900 font-medium"
                >
                  {sessionOptions.map((option) => (
                    <option key={option.id} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Field */}
              <div>
                <label htmlFor="date" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                  <Calendar size={18} className="text-gray-600" />
                  Date Préférée
                </label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white text-gray-900"
                />
              </div>

              {/* Additional Details Field */}
              <div>
                <label htmlFor="details" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                  <span className="text-gray-600">📝</span>
                  Détails supplémentaires (optionnel)
                </label>
                <textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Décrivez vos besoins, vos idées, le style que vous souhaitez..."
                  rows="4"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white text-gray-900 font-normal resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  isLoading
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-black text-white hover:bg-gray-900 active:scale-95"
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Traitement en cours...
                  </>
                ) : (
                  "Réserver mon shooting"
                )}
              </button>

              {/* Info text */}
              <p className="text-center text-sm text-gray-600">
                Nous vous répondrons dans les 24 heures avec les détails de votre séance.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
