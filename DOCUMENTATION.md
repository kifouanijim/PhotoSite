# Photo.Pro - Site de Réservation de Photographie Professionnelle

Un site professionnel de réservation de photographie construit avec **Next.js 14**, **Tailwind CSS** et **Lucide React**.

## ✨ Caractéristiques

### 🎨 Design
- **Épuré et minimaliste** : Palette noir, blanc et gris clair
- **Navigation collante** : Barre de navigation fixe et responsive
- **Section Hero** : Bannière accrocheuse avec dégradés et animations
- **Galerie filtrable** : Filtrage dynamique par catégorie
- **Formulaire de réservation** : Interface intuitive avec validation

### 📱 Responsive
- Mobile-first design
- Navigation mobile optimisée avec menu hamburger
- Grille adaptative pour tous les appareils

## 🚀 Installation

```bash
cd photo-booking
npm install lucide-react
npm run dev
```

Ouvrez http://localhost:3000 pour voir le résultat.

## 📁 Structure du Projet

```
app/
├── components/
│   ├── Navigation.js      # Navigation sticky avec menu mobile
│   ├── Hero.js            # Section hero avec gradient
│   ├── Gallery.js         # Galerie filtrable
│   ├── Services.js        # Présentation des services
│   ├── BookingForm.js     # Formulaire de réservation
│   └── Footer.js          # Pied de page
├── data/
│   └── services.js        # Tableau d'objets des prestations
└── page.js                # Page d'accueil
```

## 📋 Composants Clés

### Navigation
- Barre collante avec logo "PHOTO.PRO"
- Menu responsive avec hamburger mobile
- Bouton "Réserver" en avant
- Liens d'ancrage vers sections

### Hero
- Fond avec dégradés et motifs
- Titre accrocheur avec gradient de texte
- Boutons d'action vers galerie et réservation
- Design responsive

### Gallery
- Filtrage par catégorie : Tous, Mariage, Shooting Perso, Événement
- Grille de 3 colonnes (adaptée en mobile)
- 6 prestations avec effets hover
- Filtrage en temps réel

### Services
- 3 services clés avec icônes Lucide (Heart, Sparkles, Zap)
- Dégradés de couleurs uniques
- Animations au survol
- Liens vers formulaire de contact

### BookingForm
- Champs : Nom, Email, Type de séance (select), Date
- État de chargement simulé avec spinner (2 secondes)
- Message de confirmation après soumission
- Validation des champs
- Icônes Lucide intégrées
- Design épuré avec focus sur UX

### Footer
- Liens sociaux (Instagram, Facebook, Twitter)
- Liens rapides
- Informations de contact
- Copyright automatique

## 🎯 Données des Prestations

```javascript
// 6 prestations réparties en 3 catégories
const services = [
  { id: 1, title: "Mariage", category: "wedding", ... },
  { id: 2, title: "Mariage - Détails", category: "wedding", ... },
  { id: 3, title: "Portrait Perso", category: "personal", ... },
  { id: 4, title: "Portrait Lifestyle", category: "personal", ... },
  { id: 5, title: "Événement Corporatif", category: "event", ... },
  { id: 6, title: "Événement Social", category: "event", ... }
];
```

## 🎨 Palette de Couleurs

- **Texte principal** : Noir (#000000)
- **Arrière-plan** : Blanc (#FFFFFF)
- **Accents** : Gris clair (#F3F4F6)
- **Sombre** : Noir profond (#111827)
- **Bordures** : Gris moyen (#D1D5DB)

## 📦 Dépendances

- next@16.1.6
- react@19.2.3
- lucide-react@0.408.0
- tailwindcss@4
- @tailwindcss/postcss@4

## ✅ Fonctionnalités Implémentées

✓ Navigation sticky avec menu mobile
✓ Section Hero avec dégradés et CTA
✓ Galerie filtrable dynamique
✓ Services avec 3 catégories
✓ Formulaire de réservation complet
✓ État de chargement simulé
✓ Messages de confirmation
✓ Icônes Lucide React
✓ Tailwind CSS styling
✓ Design responsive mobile-first
✓ Footer avec liens sociaux

## 🚀 Prochaines Étapes Possibles

- Intégration avec API backend
- Envoi d'emails réels avec Nodemailer
- Galerie avec images optimisées
- Admin panel pour gérer les réservations
- Système d'authentification
- Blog avec articles
- Testimonials clients
- Calendrier disponibilités

---

© 2026 Photo.Pro - Tous droits réservés.
