# Kelev Security SARL - Site Vitrine Bilingue

Site web professionnel bilingue (FR/EN) pour Kelev Security SARL, spécialisée dans les solutions de sécurité.

## Caractéristiques

- **Bilingue FR/EN** avec changement de langue instantané
- **Design moderne** avec thème noir/doré
- **Responsive** pour tous les appareils
- **SEO optimisé** avec méta-tags localisés
- **Formulaire de contact** avec validation et anti-spam (honeypot)
- **Blog** avec articles, vidéos et photos
- **Performances** optimisées avec Vite et TailwindCSS

## Structure du Projet

```
src/
  components/          # Composants réutilisables
    Navbar.jsx        # Barre de navigation avec sélecteur de langue
    Footer.jsx        # Pied de page avec informations de contact
    Seo.jsx           # Gestion des meta-tags et SEO
  pages/              # Pages du site
    Home.jsx          # Page d'accueil avec hero et valeurs
    Services.jsx      # Page des services détaillés
    Blog.jsx          # Blog avec onglets Articles/Vidéos/Photos
    Article.jsx       # Page de détail d'article
    Contact.jsx       # Formulaire de contact/devis
    ThankYou.jsx      # Page de remerciement
    NotFound.jsx      # Page 404
  i18n/               # Internationalisation
    I18nProvider.jsx  # Provider React pour la gestion des langues
    translations.js   # Dictionnaires FR/EN
  content/            # Contenu du site
    articles.js       # Articles de blog bilingues
    videos.js         # Vidéos
    photos.js         # Photos
  config/             # Configuration
    site.js           # Configuration du site (contact, Formspree, etc.)
```

## Technologies Utilisées

- **React 18** avec hooks
- **Vite** pour le développement rapide
- **TailwindCSS** pour le styling
- **React Router v6** pour la navigation
- **react-helmet-async** pour le SEO
- **Formspree** pour les formulaires (backend serverless)

## Installation et Développement

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
npm install
```

### Développement
```bash
npm run dev
```
Le site sera disponible sur `http://localhost:5173`

### Build pour Production
```bash
npm run build
```

### Preview du Build
```bash
npm run preview
```

## Configuration

### Formulaire de Contact
Le formulaire utilise Formspree. Configurez votre ID dans `src/config/site.js`:

```javascript
forms: {
  formspreeId: "votre-id-formspree",
  recaptchaSiteKey: null // Optionnel: ajouter votre clé reCAPTCHA v3
}
```

### Analytics
Activez Google Analytics dans `src/config/site.js`:

```javascript
analytics: {
  enabled: true,
  trackingId: "votre-ga-tracking-id"
}
```

### Informations de Contact
Modifiez les coordonnées dans `src/config/site.js`:

```javascript
contact: {
  phone: "+33 1 23 45 67 89",
  email: "contact@kelev-security.fr",
  address: "123 Rue de la Sécurité, 75001 Paris"
}
```

## Gestion du Contenu

### Articles de Blog
Ajoutez/modifiez des articles dans `src/content/articles.js`:

```javascript
{
  slug: 'mon-article',
  title: 'Titre en français',
  enTitle: 'Title in English',
  excerpt: 'Extrait en français',
  enExcerpt: 'English excerpt',
  content: '<p>Contenu HTML en français</p>',
  enContent: '<p>English HTML content</p>',
  date: '2024-03-15',
  cover: '/images/articles/mon-article.jpg'
}
```

### Vidéos et Photos
Similaire pour les vidéos et photos dans leurs fichiers respectifs.

## Déploiement

### Netlify
1. Connectez votre repository Git
2. Configurez les variables d'environnement si nécessaire
3. Déployez automatiquement sur chaque push

### Vercel
1. Importez votre projet depuis Git
2. Configurez les variables d'environnement
3. Déployez

### Autres Hébergeurs
Le build génère un dossier `dist` compatible avec tous les hébergeurs statiques.

## SEO et Accessibilité

- **Meta-tags localisés** pour chaque page
- **Open Graph** pour les réseaux sociaux
- **Structured Data** pour Google
- **Navigation clavier** et **ARIA labels**
- **Contrastes** WCAG AA compliant
- **Responsive design** mobile-first

## Sécurité

- **Honeypot** anti-spam dans le formulaire
- **reCAPTCHA v3** optionnel
- **Pas de secrets exposés** côté client
- **HTTPS** recommandé en production

## Maintenance

### Ajouter du contenu
1. Éditez les fichiers dans `src/content/`
2. Ajoutez les images dans `public/images/`
3. Rebuild et déployez

### Nouvelles pages
1. Créez un composant dans `src/pages/`
2. Ajoutez la route dans `App.jsx`
3. Ajoutez les traductions dans `translations.js`
4. Configurez le SEO avec le composant `Seo`

## Support

Pour toute question ou modification, contactez l'équipe de développement.

## License

 2024 Kelev Security SARL. Tous droits réservés.
