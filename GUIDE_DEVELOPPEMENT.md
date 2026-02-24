# Guide de Développement - Photo.Pro

## 🚀 Démarrage Rapide

### Installation initiale
```bash
npm install
npm run dev
```

L'application sera disponible sur `http://localhost:3000`

## 📝 Ajouter une Nouvelle Prestation

Modifiez le fichier `app/data/services.js` :

```javascript
{
  id: 7,
  title: "Nouveau Service",
  description: "Description de la prestation",
  image: "/images/new-service.jpg",
  category: "wedding" // ou "personal" ou "event"
}
```

## 🎨 Personnaliser les Textes

Modifiez `app/constants.js` pour changer :
- Les titres (HERO_TITLE, GALLERY_TITLE, etc.)
- Les messages (FORM_SUCCESS_MESSAGE, etc.)
- Les informations de contact
- Les délais

## 🖼 Ajouter des Images

1. Placez les images dans `public/images/`
2. Actualisez les références dans `app/data/services.js`
3. Utilisez le composant Next.js Image pour l'optimisation

Exemple :
```javascript
import Image from "next/image";

<Image 
  src="/images/mariage.jpg" 
  alt="Mariage" 
  width={600} 
  height={400}
  className="w-full h-auto"
/>
```

## 🎯 Modifier le Design

### Couleurs
- Modifiez la palette dans `tailwind.config.js` sous `theme.colors`
- Utilisez les classes Tailwind (ex: `bg-black`, `text-white`)

### Typographie
- Polices : Geist (défaut) et Geist Mono (mono)
- Tailles : utilisez les classes Tailwind (`text-lg`, `text-4xl`, etc.)

### Espacement
- Marges : `m-4`, `my-8`, etc.
- Padding : `p-6`, `px-4`, etc.
- Gaps (flexbox) : `gap-4`, `gap-8`, etc.

## 📱 Points de Rupture Responsive

```
sm  : 640px   (mobile petite)
md  : 768px   (tablette)
lg  : 1024px  (desktop)
xl  : 1280px  (desktop large)
2xl : 1536px  (ultra large)
```

Exemple :
```jsx
<div className="text-sm md:text-lg lg:text-2xl">
  Responsive text
</div>
```

## 🔗 Ajouter une Nouvelle Section

1. Créez un composant dans `app/components/`
2. Importez-le dans `app/page.js`
3. Ajoutez-le à la structure de la page

Exemple minimal :
```javascript
// app/components/NewSection.js
"use client";

export default function NewSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2>Nouvelle Section</h2>
      </div>
    </section>
  );
}
```

Puis dans `app/page.js` :
```javascript
import NewSection from "@/app/components/NewSection";

export default function Home() {
  return (
    <main>
      {/* ... autres sections */}
      <NewSection />
    </main>
  );
}
```

## 📧 Intégrer un Backend Formulaire

Hors du scope actuel, mais vous pouvez :

1. Créer une route API : `app/api/booking/route.js`
2. Modifier `BookingForm.js` pour envoyer à cette route
3. Intégrer avec Nodemailer ou SendGrid pour les emails

Example:
```javascript
const response = await fetch('/api/booking', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

## 🔧 Scripts Disponibles

```bash
npm run dev    # Démarrage développement avec hot-reload
npm run build  # Build production
npm start      # Lancer production
npm run lint   # Vérifier ESLint
```

## 🐛 Dépannage

### Le serveur ne démarre pas
```bash
# Vérifiez que les dépendances sont installées
npm install

# Nettoyez le cache
rm -rf .next node_modules
npm install
```

### Styles Tailwind ne s'appliquent pas
- Vérifiez que les fichiers sont dans `app/` ou `components/`
- Redémarrez le serveur de développement

### Icônes Lucide ne s'affichent pas
```bash
# Réinstallez lucide-react
npm install lucide-react --save
npm run dev
```

## 📚 Ressources Utiles

- [Next.js 14 Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [React Docs](https://react.dev)

## 🚀 Déploiement sur Vercel

```bash
# 1. Poussez le code sur GitHub
git push origin main

# 2. Connectez Vercel à votre repo
# https://vercel.com/new

# 3. Vercel construira et déploiera automatiquement
```

## 💡 Bonnes Pratiques

✅ Utilisez les composants `"use client"` pour l'interactivité
✅ Organizez les imports avec les chemins absolus (`@/app/...`)
✅ Utilisez les classes Tailwind plutôt que CSS personnalisé
✅ Testez sur mobile avec l'outil de développement
✅ Utilisez des hooks React pour l'état (`useState`, `useEffect`)
✅ Créez les composants réutilisables dans `app/components/`

---

**Besoin d'aide ?** Consultez la documentation officielle ou les commentaires dans le code.
