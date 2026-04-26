"use client";

import { useState, useEffect } from "react";
import { AlertCircle, Mail, Calendar, User, Camera, ShieldAlert, CreditCard, Clock, Loader2 } from "lucide-react";
import { sessionTypes, depositAmounts } from "@/app/data/services";

const SESSION_ORDER = ["personal", "wedding", "boost", "influence", "expert"];

const sortedSessionTypes = [...sessionTypes].sort(
  (a, b) => SESSION_ORDER.indexOf(a.value) - SESSION_ORDER.indexOf(b.value)
);

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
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

  // Pré-sélectionner le type de séance depuis l'URL (?type=boost)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    if (type && depositAmounts[type]) {
      setFormData((prev) => ({ ...prev, sessionType: type }));
    }
  }, []);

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
      .then((data) => setAvailableSlots(data.availableSlots || []))
      .catch(() => setAvailableSlots([]))
      .finally(() => setLoadingSlots(false));
  }, [formData.date]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError(null);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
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

  const today = new Date().toISOString().split("T")[0];

  const isForfait = ["boost", "influence", "expert"].includes(formData.sessionType);

  return (
    <section id="contact" className="w-full py-24 bg-gray-50" aria-labelledby="contact-heading">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-200 text-gray-600 text-xs font-semibold tracking-widest uppercase mb-4">
            Réservation
          </span>
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
            Réserver mon shooting
          </h2>
          <p className="text-gray-500 text-lg">
            Complétez le formulaire et réglez votre acompte pour confirmer la date
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {error && (
            <div role="alert" className="bg-red-50 p-5 flex items-start gap-3 border-b border-red-100">
              <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} aria-hidden="true" />
              <p className="text-red-700 font-medium text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8 space-y-6" noValidate>

            <div>
              <label htmlFor="name" className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                <User size={14} aria-hidden="true" />
                Nom Complet
              </label>
              <input
                id="name" type="text" name="name"
                value={formData.name} onChange={handleChange}
                required autoComplete="name" placeholder="Jean Dupont"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all bg-gray-50 focus:bg-white text-gray-900 placeholder:text-gray-300"
              />
            </div>

            <div>
              <label htmlFor="email" className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                <Mail size={14} aria-hidden="true" />
                Adresse Email
              </label>
              <input
                id="email" type="email" name="email"
                value={formData.email} onChange={handleChange}
                required autoComplete="email" placeholder="jean@exemple.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all bg-gray-50 focus:bg-white text-gray-900 placeholder:text-gray-300"
              />
            </div>

            <div>
              <label htmlFor="sessionType" className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                <Camera size={14} aria-hidden="true" />
                Type de Séance
              </label>
              <select
                id="sessionType" name="sessionType"
                value={formData.sessionType} onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all bg-gray-50 focus:bg-white text-gray-900 font-medium"
              >
                {sortedSessionTypes.map((option) => (
                  <option key={option.id} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            {isForfait && (
              <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm text-blue-800">
                <strong>Forfait mensuel :</strong> engagement minimum 3 mois. La première séance sera planifiée après validation du paiement.
              </div>
            )}

            <div>
              <label htmlFor="date" className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                <Calendar size={14} aria-hidden="true" />
                {isForfait ? "Date de la première séance" : "Date"}
              </label>
              <input
                id="date" type="date" name="date"
                value={formData.date} onChange={handleChange}
                required min={today}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all bg-gray-50 focus:bg-white text-gray-900"
              />
            </div>

            {formData.date && (
              <div>
                <label htmlFor="time" className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                  <Clock size={14} aria-hidden="true" />
                  Créneau horaire
                  {loadingSlots && <Loader2 size={12} className="animate-spin text-gray-400 ml-1" aria-hidden="true" />}
                </label>

                {loadingSlots ? (
                  <div className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-400 text-sm">
                    Chargement des créneaux…
                  </div>
                ) : availableSlots.length === 0 ? (
                  <div className="w-full px-4 py-3 border border-amber-200 rounded-xl bg-amber-50 text-amber-800 text-sm font-medium">
                    Aucun créneau disponible pour cette date. Veuillez choisir une autre date.
                  </div>
                ) : (
                  <select
                    id="time" name="time"
                    value={formData.time} onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all bg-gray-50 focus:bg-white text-gray-900 font-medium"
                  >
                    <option value="">— Choisir un créneau —</option>
                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                )}
              </div>
            )}

            <div>
              <label htmlFor="details" className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                Détails supplémentaires{" "}
                <span className="font-normal text-gray-400 normal-case tracking-normal">(optionnel)</span>
              </label>
              <textarea
                id="details" name="details"
                value={formData.details} onChange={handleChange}
                placeholder="Décrivez vos besoins, votre style, vos idées…"
                rows="3"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all bg-gray-50 focus:bg-white text-gray-900 resize-none placeholder:text-gray-300"
              />
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard size={16} className="text-gray-600" aria-hidden="true" />
                  <span className="font-semibold text-gray-800 text-sm">
                    {isForfait ? "Premier mois" : "Acompte de réservation"}
                  </span>
                </div>
                <span className="text-2xl font-bold text-black">{deposit.label}</span>
              </div>
              <p className="text-xs text-gray-500">{deposit.description}</p>
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-lg px-4 py-3">
                <ShieldAlert size={14} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-amber-800 font-medium">
                  Ce paiement est <strong>non remboursable</strong> en cas d&apos;annulation de votre part.
                  Il sera déduit du montant total lors de votre séance.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !formData.time || availableSlots.length === 0}
              aria-busy={isLoading}
              className={`w-full py-4 rounded-xl font-semibold text-base transition-all duration-200 flex items-center justify-center gap-3 ${
                isLoading || !formData.time || availableSlots.length === 0
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-900 active:scale-[0.98]"
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                  Redirection vers le paiement…
                </>
              ) : (
                <>
                  <CreditCard size={18} aria-hidden="true" />
                  Payer — {deposit.label}
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-400">
              Paiement sécurisé par <span className="font-semibold text-gray-600">Stripe</span>.
              Un email de confirmation vous sera envoyé après paiement.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
