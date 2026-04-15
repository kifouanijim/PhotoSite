import { Heart, Sparkles, Zap } from "lucide-react";

// Données des prestations photographiques (galerie)
export const services = [
  {
    id: 1,
    title: "Mariage",
    slug: "mariage",
    description: "Capturez le plus beau jour de votre vie. Tarif: 350 euros pour les photos.",
    detailDescription: "Je vous accompagne pour raconter votre jour J avec des images naturelles et elegantes. La formule mariage est a 350 euros et comprend une seance photo complete des moments essentiels.",
    image: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/94bc0cba-f504-4115-887e-9703dec78b8d_rw_1920.jpg?h=3d4fb9cc305a00c424ce7bac282e15e0",
    detailImage: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/c4fdb153-9c9e-449d-aa5e-7b54cdfaf17f_rw_1920.jpg?h=2ce8373411dcee0190c307d60bcd3f05",
    category: "wedding"
  },
  {
    id: 3,
    title: "Portrait Perso",
    slug: "portrait-perso",
    description: "Séance en studio ou extérieur pour votre book. Tarif: 80 euros.",
    detailDescription: "Le shooting perso est ideal pour avoir des portraits modernes et authentiques. Le tarif est de 80 euros pour une seance individuelle, avec une approche adaptee a votre style.",
    image: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/7c354e4e-65bb-471d-b43a-7a8a405941d5_rw_1920.jpg?h=aac829e8e85c58c3b52accb543009c87",
    detailImage: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/b855efc8-464a-4e6b-9c0a-3e137b3424b9_rw_1920.jpg?h=60a7454328d37c9ba3fb5b273b9d06a9",
    category: "personal"
  },
  {
    id: 6,
    title: "Événement Social",
    slug: "evenement-social",
    description: "Immortalisez les moments importants de vos célébrations. Pour les tarifs événementiels, contactez-moi.",
    detailDescription: "Pour les evenements sociaux, je propose une couverture photo sur mesure selon la duree et le type de prestation. Contactez-moi pour recevoir un devis adapte a votre evenement.",
    image: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/dac136ed-fd30-4de4-bae3-b4b00302dfd9_rw_1920.jpg?h=2eef758576a4963d99f78cd750dd5691",
    detailImage: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/f958c579-5ce4-40e9-9d6b-3a8b22082bf5_rw_1920.jpg?h=aeecc95e925c8b5be698bfd2bb7aa240",
    category: "event"
  }
];

// Montants d'acompte par type de séance (en centimes pour Stripe)
export const depositAmounts = {
  wedding:  { amount: 10000, label: "100 €", description: "Acompte mariage (tarif total : 350 €)" },
  personal: { amount: 2500,  label: "25 €",  description: "Acompte portrait perso (tarif total : 80 €)" },
  event:    { amount: 5000,  label: "50 €",  description: "Acompte événement (devis sur mesure)" },
};

// Créneaux horaires disponibles
export const timeSlots = [
  "09:00", "10:00", "11:00", "12:00",
  "14:00", "15:00", "16:00", "17:00", "18:00",
];

export const galleryCategories = [
  { id: "all", label: "Tous", value: "all" },
  { id: "wedding", label: "Mariage", value: "wedding" },
  { id: "personal", label: "Shooting Perso", value: "personal" },
  { id: "event", label: "Événement", value: "event" }
];

// Données des cartes services (section Services)
export const serviceCards = [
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
