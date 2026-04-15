"use client";

<<<<<<< HEAD
import { useState, useEffect } from "react";
import { AlertCircle, Mail, Calendar, User, Camera, ShieldAlert, CreditCard, Clock, Loader2 } from "lucide-react";
import { galleryCategories, depositAmounts } from "@/app/data/services";

// Portrait Perso en premier, puis les autres
const SESSION_ORDER = ["personal", "wedding", "event"];
=======
import { useState } from "react";
import { CheckCircle, Mail, Calendar, User, Camera } from "lucide-react";
import { galleryCategories } from "@/app/data/services";
>>>>>>> e2a9c0ad85330eee98917e953f5b5c25be58b8c7

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
<<<<<<< HEAD
    sessionType: "personal",
    date: "",
    time: "",
    details: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const deposit = depositAmounts[formData.sessionType];

  const sessionOptions = [...galleryCategories]
    .filter((cat) => cat.value !== "all")
    .sort((a, b) => SESSION_ORDER.indexOf(a.value) - SESSION_ORDER.indexOf(b.value));

  // Charge les créneaux disponibles quand la date change
  useEffect(() => {
    if (!formData.date) {
      setAvailableSlots([]);
      setFormData((prev) => ({ ...prev, time: "" }));
      return;
    }

    setLoadingSlots(true);
    setFormData((prev) => ({ ...prev, time: "" }));

    fetch(`/api/available-slots?date=${formData.date}`)
      .then((res) => res.json())
      .then((data) => {
        setAvailableSlots(data.availableSlots || []);
      })
      .catch(() => setAvailableSlots([]))
      .finally(() => setLoadingSlots(false));
  }, [formData.date]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError(null);
    setFormData((prev) => ({ ...prev, [name]: value }));
=======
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
>>>>>>> e2a9c0ad85330eee98917e953f5b5c25be58b8c7
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
<<<<<<< HEAD
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erreur lors de la création du paiement.");
      }

      window.location.href = data.url;
    } catch (err) {
      setIsLoading(false);
      setError(err.message || "Une erreur s'est produite. Veuillez réessayer.");
    }
  };

  // Date minimum = aujourd'hui
  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="contact" className="w-full py-20 bg-gray-50" aria-labelledby="contact-heading">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
            Réserver mon shooting
          </h2>
          <p className="text-xl text-gray-600">
            Complétez le formulaire et réglez votre acompte pour confirmer la date
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {error && (
            <div role="alert" className="bg-red-50 p-6 flex items-start gap-4 border-l-4 border-red-500">
              <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={22} aria-hidden="true" />
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8 space-y-6" noValidate>
            {/* Nom */}
            <div>
              <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                <User size={18} className="text-gray-600" aria-hidden="true" />
                Nom Complet
              </label>
              <input
                id="name" type="text" name="name"
                value={formData.name} onChange={handleChange}
                required autoComplete="name" placeholder="Jean Dupont"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                <Mail size={18} className="text-gray-600" aria-hidden="true" />
                Adresse Email
              </label>
              <input
                id="email" type="email" name="email"
                value={formData.email} onChange={handleChange}
                required autoComplete="email" placeholder="jean@exemple.com"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white"
              />
            </div>

            {/* Type de séance */}
            <div>
              <label htmlFor="sessionType" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                <Camera size={18} className="text-gray-600" aria-hidden="true" />
                Type de Séance
              </label>
              <select
                id="sessionType" name="sessionType"
                value={formData.sessionType} onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white text-gray-900 font-medium"
              >
                {sessionOptions.map((option) => (
                  <option key={option.id} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                <Calendar size={18} className="text-gray-600" aria-hidden="true" />
                Date
              </label>
              <input
                id="date" type="date" name="date"
                value={formData.date} onChange={handleChange}
                required min={today}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white text-gray-900"
              />
            </div>

            {/* Heure — apparaît uniquement après sélection d'une date */}
            {formData.date && (
              <div>
                <label htmlFor="time" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                  <Clock size={18} className="text-gray-600" aria-hidden="true" />
                  Créneau horaire
                  {loadingSlots && (
                    <Loader2 size={14} className="animate-spin text-gray-400 ml-1" aria-hidden="true" />
                  )}
                </label>

                {loadingSlots ? (
                  <div className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-400 text-sm">
                    Chargement des créneaux disponibles...
                  </div>
                ) : availableSlots.length === 0 ? (
                  <div className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg bg-amber-50 text-amber-800 text-sm font-medium">
                    Aucun créneau disponible pour cette date. Veuillez choisir une autre date.
                  </div>
                ) : (
                  <select
                    id="time" name="time"
                    value={formData.time} onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white text-gray-900 font-medium"
                  >
                    <option value="">-- Choisir un créneau --</option>
                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                )}
              </div>
            )}

            {/* Détails */}
            <div>
              <label htmlFor="details" className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                <span className="text-gray-600" aria-hidden="true">📝</span>
                Détails supplémentaires{" "}
                <span className="font-normal text-gray-500">(optionnel)</span>
              </label>
              <textarea
                id="details" name="details"
                value={formData.details} onChange={handleChange}
                placeholder="Décrivez vos besoins, vos idées, le style que vous souhaitez..."
                rows="3"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-gray-50 focus:bg-white text-gray-900 resize-none"
              />
            </div>

            {/* Récapitulatif acompte */}
            <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard size={18} className="text-gray-700" aria-hidden="true" />
                  <span className="font-semibold text-gray-900">Acompte de réservation</span>
                </div>
                <span className="text-2xl font-bold text-black">{deposit.label}</span>
              </div>
              <p className="text-sm text-gray-600">{deposit.description}</p>
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                <ShieldAlert size={16} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-amber-800 font-medium">
                  Cet acompte est <strong>non remboursable</strong> en cas d&apos;annulation de votre part.
                  Il sera déduit du montant total lors de votre séance.
                </p>
              </div>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={isLoading || !formData.time || availableSlots.length === 0}
              aria-busy={isLoading}
              className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                isLoading || !formData.time || availableSlots.length === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-900 active:scale-95"
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                  Redirection vers le paiement...
                </>
              ) : (
                <>
                  <CreditCard size={20} aria-hidden="true" />
                  Payer l&apos;acompte — {deposit.label}
                </>
              )}
            </button>

            <p className="text-center text-sm text-gray-500">
              Paiement sécurisé par{" "}
              <span className="font-semibold text-gray-700">Stripe</span>.
              Un email de confirmation vous sera envoyé après paiement.
            </p>
          </form>
=======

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
>>>>>>> e2a9c0ad85330eee98917e953f5b5c25be58b8c7
        </div>
      </div>
    </section>
  );
}
