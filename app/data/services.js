import { Heart, Sparkles, Zap, TrendingUp, Star } from "lucide-react";

// Données des prestations photographiques (galerie)
export const services = [
  {
    id: 1,
    title: "Mariage",
    slug: "mariage",
    description: "Journée complète à partir de 500 € · Soirée incluse à 800 € · 500+ photos livrées",
    detailDescription: `Votre mariage mérite bien plus que de simples photos — il mérite une histoire.

Je vous accompagne de la préparation jusqu'au dernier slow, en restant discret pour saisir les instants les plus vrais : le fou rire avant l'entrée, le regard échangé à l'autel, les larmes du père, les enfants qui dansent.

Formule Journée — 500 €
Couverture de la cérémonie et des moments clés de la réception. Plus de 500 photos retouchées livrées en haute résolution sur une galerie privée en ligne, téléchargeable à vie.

Formule Journée + Soirée — 800 €
De la préparation au dernier danseur. La soirée est souvent là où les vraies émotions éclatent — et c'est exactement là que je suis le plus utile. Plus de 500 photos retouchées, livraison sous 3 à 4 semaines.

Ce qui est inclus dans les deux formules :
· Consultation préalable pour cadrer votre vision
· Repérage du lieu si nécessaire
· Retouche professionnelle de chaque photo
· Galerie privée sécurisée, téléchargement illimité
· 1 album numérique souvenir offert

Acompte de réservation : 150 € (déduit du total). Places limitées par week-end — réservez tôt pour bloquer votre date.`,
    image: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/94bc0cba-f504-4115-887e-9703dec78b8d_rw_1920.jpg?h=3d4fb9cc305a00c424ce7bac282e15e0",
    detailImage: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/c4fdb153-9c9e-449d-aa5e-7b54cdfaf17f_rw_1920.jpg?h=2ce8373411dcee0190c307d60bcd3f05",
    category: "wedding"
  },
  {
    id: 3,
    title: "Portrait Perso",
    slug: "portrait-perso",
    description: "Séance 1h en studio ou extérieur · 80 € · ~15 photos retouchées livrées",
    detailDescription: `Un bon portrait, c'est celui dans lequel on se reconnaît vraiment.

Pas de poses figées, pas d'artifice. Je travaille en mode conversation pour vous mettre à l'aise, et c'est là que les meilleures images apparaissent — naturellement.

Ce qui est inclus — 80 € :
· 1 heure de shooting en extérieur ou en studio
· Conseil de tenue et de lieu en amont
· Sélection et retouche de ~15 photos en haute résolution
· Livraison sur galerie privée en ligne sous 5 à 7 jours

Pour qui ?
Book professionnel (LinkedIn, site, presse), mise à jour de photo de profil, portrait artistique, cadeau personnalisé, préparation d'un événement.

Option Studio (+50 €) :
Fond neutre, éclairage maîtrisé, ambiance mode ou corporate. Idéal si vous avez besoin d'un rendu très épuré et polyvalent.

Acompte de réservation : 25 € (déduit du total). Disponibilité rapide — souvent possible dans la semaine.`,
    image: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/7c354e4e-65bb-471d-b43a-7a8a405941d5_rw_1920.jpg?h=aac829e8e85c58c3b52accb543009c87",
    detailImage: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/b855efc8-464a-4e6b-9c0a-3e137b3424b9_rw_1920.jpg?h=60a7454328d37c9ba3fb5b273b9d06a9",
    category: "personal"
  }
];

export const galleryCategories = [
  { id: "all",      label: "Tous",          value: "all" },
  { id: "wedding",  label: "Mariage",       value: "wedding" },
  { id: "personal", label: "Shooting Perso", value: "personal" },
];

// Types de séances pour le formulaire de réservation
export const sessionTypes = [
  { id: "personal",  label: "Portrait Perso",                  value: "personal" },
  { id: "wedding",   label: "Mariage — Journée (500 €)",        value: "wedding" },
  { id: "boost",     label: "Forfait Boost — 145 €/mois",       value: "boost" },
  { id: "influence", label: "Forfait Influence — 270 €/mois",   value: "influence" },
  { id: "expert",    label: "Forfait Expert — 480 €/mois",      value: "expert" },
];

// Montants d'acompte par type de séance (en centimes pour Stripe)
export const depositAmounts = {
  wedding:   { amount: 15000, label: "150 €",  description: "Acompte mariage · Journée 500 € · Journée + Soirée 800 €" },
  personal:  { amount: 2500,  label: "25 €",   description: "Acompte portrait perso (tarif total : 80 €)" },
  boost:     { amount: 14500, label: "145 €",  description: "Premier mois — Forfait Boost (2 séances/mois)" },
  influence: { amount: 27000, label: "270 €",  description: "Premier mois — Forfait Influence (4 séances/mois)" },
  expert:    { amount: 48000, label: "480 €",  description: "Premier mois — Forfait Expert (8h/mois)" },
};

// Créneaux horaires disponibles
export const timeSlots = [
  "09:00", "10:00", "11:00", "12:00",
  "14:00", "15:00", "16:00", "17:00", "18:00",
];

// Cartes de la section Services (Mariages + Portraits)
export const serviceCards = [
  {
    icon: Heart,
    title: "Mariages",
    description: "De la préparation au dernier slow — je raconte votre jour J en images authentiques. Journée dès 500 €, soirée incluse à 800 €. 500+ photos retouchées livrées.",
    color: "from-pink-500 to-rose-500",
    value: "wedding",
  },
  {
    icon: Sparkles,
    title: "Portraits Personnels",
    description: "Un portrait qui vous ressemble vraiment. En studio ou en extérieur, 1h de shooting, ~15 photos retouchées livrées sous 7 jours. À partir de 80 €.",
    color: "from-purple-500 to-indigo-500",
    value: "personal",
  }
];

// Forfaits Création de Contenu
export const forfaitCards = [
  {
    icon: Zap,
    tag: null,
    title: 'Forfait "Boost"',
    subtitle: "2 séances / mois",
    price: "145",
    perMonth: true,
    pricePerHour: "~72 € / heure",
    saving: "Économisez 15 €",
    description: "Parfait pour publier régulièrement sans vous ruiner. Deux séances par mois suffisent pour maintenir une présence visuelle cohérente et professionnelle sur vos réseaux.",
    features: [
      "2 séances de 1h en extérieur / mois",
      "~15 photos retouchées / séance",
      "Idéal pour 1 publication / semaine",
      "Engagement minimum : 3 mois",
      "Style et lieux adaptés à votre univers",
    ],
    color: "from-sky-500 to-blue-600",
    value: "boost",
  },
  {
    icon: TrendingUp,
    tag: "Le plus populaire",
    title: 'Forfait "Influence"',
    subtitle: "4 séances / mois",
    price: "270",
    perMonth: true,
    pricePerHour: "~67 € / heure",
    saving: "Économisez 50 €",
    description: "Le format préféré des créateurs actifs. Une séance par semaine pour un feed toujours frais, un contenu varié et une image de marque qui s'impose naturellement.",
    features: [
      "4 séances de 1h en extérieur / mois",
      "~15 photos retouchées / séance",
      "1 contenu frais par semaine garanti",
      "Engagement minimum : 3 mois",
      "Report d'1h max sur le mois suivant",
      "Briefing mensuel inclus",
    ],
    color: "from-violet-500 to-purple-600",
    value: "influence",
  },
  {
    icon: Star,
    tag: null,
    title: 'Forfait "Expert"',
    subtitle: "8h à répartir / mois",
    price: "480",
    perMonth: true,
    pricePerHour: "60 € / heure",
    saving: "Économisez 160 €",
    description: "Pour les marques, agences et créateurs à fort volume. Vous gérez votre planning, je suis votre photographe attitré. Un seul interlocuteur, une qualité constante.",
    features: [
      "8h de shooting à répartir librement",
      "~15 photos retouchées / heure de shooting",
      "Option studio disponible (+50 € / séance)",
      "Engagement minimum : 3 mois",
      "Report d'1h max sur le mois suivant",
      "1 facture mensuelle unique",
      "Accès prioritaire aux créneaux",
    ],
    color: "from-amber-500 to-orange-500",
    value: "expert",
  },
];
