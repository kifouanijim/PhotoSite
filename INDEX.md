# 📑 INDEX DU PROJET - Photo.Pro

## 🗂️ Vue d'ensemble complète

### 📱 Interface Utilisateur
```
Navigation (Sticky)
    ↓
Hero (Bannière)
    ↓
Galerie (Filtrable)
    ↓
Services (3 colonnes)
    ↓
Formulaire (Réservation)
    ↓
Footer
```

---

## 📁 STRUCTURE FICHIERS

### 🎨 Composants (app/components/)

| Fichier | Fonction | Ligne | User |
|---------|----------|-------|------|
| **Navigation.js** | Barre collante responsive | menu + mobile | ✅ Yes |
| **Hero.js** | Section bannière accrocheuse | gradient + CTA | ✅ Yes |
| **Gallery.js** | Galerie filtrable 6 prestations | filter + grid | ✅ Yes |
| **Services.js** | 3 services avec icônes | cards + hover | ✅ Yes |
| **BookingForm.js** | Formulaire réservation complet | form + loading | ✅ Yes |
| **Footer.js** | Pied de page | links + social | ✅ Yes |

### 📊 Données (app/data/)

| Fichier | Contenu |
|---------|---------|
| **services.js** | 6 prestations (wedding, personal, event) + catégories |

### ⚙️ Configuration (app/)

| Fichier | Utilité |
|---------|---------|
| **constants.js** | Textes et constantes du site |
| **layout.js** | Métadonnées et structure HTML |
| **page.js** | Composition page d'accueil |
| **globals.css** | Styles globaux Tailwind |

### 🎛️ Racine projet

| Fichier | Utilité |
|---------|---------|
| **package.json** | Dépendances + scripts |
| **tailwind.config.js** | Configuration design Tailwind |
| **next.config.mjs** | Configuration Next.js |
| **jsconfig.json** | Alias chemins (`@/`) |
| **postcss.config.mjs** | PostCSS pour Tailwind |
| **eslint.config.mjs** | Linting règles |

### 📚 Documentation

| Fichier | Contenu |
|---------|---------|
| **DOCUMENTATION.md** | Documentation complète projet |
| **GUIDE_DEVELOPPEMENT.md** | Guide modif & extension |
| **SETUP_COMPLETE.md** | Checklist installation |
| **EXEMPLES_CODE.md** | Snippets code réutilisables |
| **INDEX.md** | Ce fichier |

---

## 🚀 COMMANDES ESSENTIELLES

```bash
# Installation des dépendances
npm install

# Démarrage développement (http://localhost:3000)
npm run dev

# Build production
npm run build

# Lancer production
npm start

# Linting ESLint
npm run lint
```

---

## 📖 DOCUMENTATION RAPIDE

### Pour Commencer
→ Lire : **SETUP_COMPLETE.md**

### Pour Développer
→ Lire : **GUIDE_DEVELOPPEMENT.md**

### Pour Copier-Coller du Code
→ Lire : **EXEMPLES_CODE.md**

### Pour Comprendre le Projet
→ Lire : **DOCUMENTATION.md**

---

## 🎯 SECTIONS DU SITE

### 1. Navigation
- Logo "PHOTO.PRO"
- Menu desktop (Galerie, Services, Contact)
- Menu mobile (hamburger)
- Bouton "Réserver"

### 2. Hero
- Fond dégradé noir/gris
- Titre principal + sous-titre
- 2 boutons CTA
- Placeholder image

### 3. Galerie
- Filtres : Tous, Mariage, Personnel, Événement
- Grille 3 colonnes (responsive)
- 6 cartes prestations
- Hover effects

### 4. Services
- 3 services clés
- Icônes Lucide
- Dégradés colorés
- Liens "En savoir plus"

### 5. Formulaire
- Champ Nom (required)
- Champ Email (required)
- Select Type de séance
- Champ Date (required)
- Loading state
- Success message

### 6. Footer
- Section marque
- Liens rapides
- Infos contact
- Réseaux sociaux

---

## 🔧 MODIFICATIONS COURANTES

### Changer les textes
→ Modifiez `app/constants.js`

### Ajouter une prestation
→ Modifiez `app/data/services.js`

### Personnaliser les styles
→ Modifiez `tailwind.config.js`

### Changer les couleurs
→ Cherchez les classnames Tailwind dans les composants

### Ajouter une icône Lucide
```javascript
import { IconName } from "lucide-react";
<IconName size={24} />
```

### Créer une nouvelle section
1. Créez `app/components/NewSection.js`
2. Importez dans `app/page.js`
3. Ajoutez au main

---

## 🔗 COMPOSANTS INTERCONNECTÉS

```
page.js
├── Navigation ─────────────────── N/A
├── Hero ───────────────────────── N/A
├── Gallery ──────────────────────── services.js (data)
├── Services ───────────────────────── galleryCategories (data)
├── BookingForm ──────────────────────── galleryCategories (data)
└── Footer ─────────────────────── N/A
```

---

## 🎨 COULEURS UTILISÉES

| Couleur | Classe Tailwind | Usage |
|---------|---|---|
| Noir | `black` | Texte, fond, accents |
| Blanc | `white` | Fond, texte |
| Gris clair | `gray-100` | Arrière-plans |
| Gris moyen | `gray-400` | Texte secondaire |
| Gris foncé | `gray-900` | Fond foncé |

---

## 📱 RESPONSIVE DESIGN

| Breakpoint | Taille | Usage |
|-----------|--------|-------|
| Mobile | < 640px | `default` classes |
| Tablette | 640px-1024px | `md:` classes |
| Desktop | > 1024px | `lg:` classes |

Exemples :
```jsx
<div className="text-sm md:text-lg lg:text-2xl">
  Responsive text
</div>
```

---

## 👥 DONNÉES SCHEMAS

### Service Object
```javascript
{
  id: number,
  title: string,
  description: string,
  image: string,
  category: "wedding" | "personal" | "event"
}
```

### Form Data
```javascript
{
  name: string,
  email: string,
  sessionType: string,
  date: string
}
```

### Category Object
```javascript
{
  id: string,
  label: string,
  value: string
}
```

---

## 🔐 SÉCURITÉ

- ✅ Inputs validés
- ✅ Emails validés
- ✅ XSS protégé (React echapper)
- ✅ CSRF token (à implémenter avec backend)
- ✅ Rate limiting (à implémenter)

---

## ⚡ PERFORMANCE

- ✅ Tailwind CSS (lightweight)
- ✅ Lucide React (optimisé)
- ✅ Next.js Image optimization (ready)
- ✅ Code splitting automatique
- ✅ Tree shaking inclus

---

## 🧪 TESTING (Futur)

Pour ajouter des tests:
```bash
npm install -D jest @testing-library/react
```

Créez : `__tests__/components/Gallery.test.js`

---

## 🚢 DEPLOYMENT READY

Prêt pour Vercel :
```bash
npm run build
npm start
```

Ou sur votre serveur :
```bash
npm run build
# Déployez le dossier .next avec node_modules
```

---

## 🐛 TROUBLESHOOTING

| Problème | Solution |
|----------|----------|
| Styles ne s'appliquent pas | Redémarrez `npm run dev` |
| Icônes manquantes | `npm install lucide-react` |
| Port 3000 occupé | `npm run dev -- -p 3001` |
| Module absent | `npm install` |

---

## 📞 SUPPORT

- Docs Next.js : https://nextjs.org/docs
- Docs Tailwind : https://tailwindcss.com/docs
- Icônes Lucide : https://lucide.dev/
- React Docs : https://react.dev/

---

## 🎓 NIVEAU DE COMPLEXITÉ

| Composant | Difficulté | Client-side | Hook |
|-----------|-----------|-------------|------|
| Navigation | Facile | ✅ Oui | useState |
| Hero | Facile | ❌ Non | N/A |
| Gallery | Moyen | ✅ Oui | useState |
| Services | Facile | ❌ Non | N/A |
| BookingForm | Moyen | ✅ Oui | useState |
| Footer | Facile | ❌ Non | N/A |

---

## 📊 TAILLE PROJET

- Composants : 6
- Lignes code : ~1000+
- Fichiers CSS : 0 (Tailwind)
- Fichiers JS : 10+
- Dépendances : 4 essentielles

---

**Créé avec ❤️** | Février 2026 | Next.js 14 | Tailwind CSS 4 | Lucide React

⬅️  [RETOUR](./SETUP_COMPLETE.md) | ➡️  [DÉVELOPPEMENT](./GUIDE_DEVELOPPEMENT.md)
