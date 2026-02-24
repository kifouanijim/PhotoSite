// Exemples de Code - Photo.Pro
// Utilisez ces snippets pour ajouter rapidement de nouvelles fonctionnalités

// ============================================================================
// 1. AJOUTER UNE NOUVELLE PRESTATION À LA GALERIE
// ============================================================================

// Dans app/data/services.js, ajoutez à l'array:
{
  id: 7,
  title: "Grossesse et Maternité",
  description: "Capturer la beauté de la maternité avec tendresse et professionnalisme.",
  image: "/images/maternity.jpg",
  category: "personal"
}

// ============================================================================
// 2. CRÉER UN NOUVEAU COMPOSANT SIMPLE
// ============================================================================

// app/components/Testimonials.js
"use client";

import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Marie Dupont",
      text: "Excellent travail, photos magnifiques!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Avis Clients</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
              <p className="font-semibold">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. AJOUTER UN BOUTON PERSONNALISÉ RÉUTILISABLE
// ============================================================================

// app/components/Button.js
export default function Button({ 
  children, 
  variant = "primary", 
  size = "md",
  className = "",
  ...props 
}) {
  const baseStyles = "font-semibold transition-all duration-300 rounded-lg";
  
  const variants = {
    primary: "bg-black text-white hover:bg-gray-900",
    secondary: "border-2 border-gray-700 text-black hover:bg-gray-100",
    tertiary: "bg-gray-100 text-black hover:bg-gray-200"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// Utilisation : <Button variant="primary" size="lg">Cliquez-moi</Button>

// ============================================================================
// 4. AJOUTER UN HOOK PERSONNALISÉ POUR GÉRER LES FORMULAIRES
// ============================================================================

// app/hooks/useForm.js
"use client";
import { useState } from "react";

export function useForm(initialValues, onSubmit) {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    setFormData,
    setErrors
  };
}

// ============================================================================
// 5. INTÉGRATION D'UNE API (exemple backend)
// ============================================================================

// app/api/booking/route.js
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Validez les données
    if (!data.name || !data.email || !data.date) {
      return NextResponse.json(
        { error: 'Champs requis manquants' },
        { status: 400 }
      );
    }

    // Ici, enregistrez dans une base de données
    // const booking = await db.bookings.create(data);

    // Simulez une sauvegarde
    console.log('Nouvelle réservation:', data);

    return NextResponse.json({
      success: true,
      message: 'Réservation confirmée'
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// ============================================================================
// 6. MODIFIER LE FORMULAIRE POUR UTILISER L'API RÉELLE
// ============================================================================

// Dans BookingForm.js, remplacez le handleSubmit:
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const response = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la soumission');
    }

    const result = await response.json();
    setSubmitted(true);

    setTimeout(() => {
      setFormData({ name: "", email: "", sessionType: "wedding", date: "" });
      setSubmitted(false);
    }, 3000);
  } catch (error) {
    console.error('Erreur:', error);
    // Afficher un message d'erreur
  } finally {
    setIsLoading(false);
  }
};

// ============================================================================
// 7. CRÉER UN COMPOSANT D'IMAGE OPTIMISÉ
// ============================================================================

// app/components/OptimizedImage.js
import Image from "next/image";

export default function OptimizedImage({ src, alt, title, category }) {
  return (
    <div className="relative overflow-hidden rounded-lg h-80">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover hover:scale-110 transition-transform duration-300"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
        <div className="text-white">
          <h3 className="font-bold text-lg">{title}</h3>
          <p className="text-gray-200 text-sm">{category}</p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. AJOUTER DU DEBUGGING EN PRODUCTION
// ============================================================================

// app/utils/logger.js
export const logger = {
  log: (msg, data = {}) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`✓ ${msg}`, data);
    }
  },
  error: (msg, error = {}) => {
    console.error(`✗ ${msg}`, error);
  },
  info: (msg, data = {}) => {
    console.info(`ℹ ${msg}`, data);
  }
};

// Utilisation: logger.log("Formulaire soumis", formData);

// ============================================================================
// 9. CRÉER UN LAYOUT PERSONNALISÉ POUR UNE SOUS-PAGE
// ============================================================================

// app/portfolio/layout.js
export default function PortfolioLayout({ children }) {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-black text-white py-12">
        <h1 className="text-5xl font-bold text-center">Notre Portfolio</h1>
      </div>
      {children}
    </div>
  );
}

// ============================================================================
// 10. CONFIGURATION ENVIRONNEMENT (.env.local)
// ============================================================================

// .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-password

# Base de données
DATABASE_URL=mongodb://localhost:27017/photo-pro

# Analytics (optionnel)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
