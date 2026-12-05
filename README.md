# WEBORA — Site officiel de l'agence

**« Votre entreprise mérite d'être visible. »**

Site institutionnel et commercial de **WEBORA**, agence digitale accompagnant les petites et moyennes entreprises africaines dans la création et le développement de leur présence en ligne.

## Stack technique

- **Astro** (génération statique SSG)
- **TypeScript** (`strict`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide Icons** (`lucide-astro`)
- **Polices locales** (`@fontsource/manrope` et `@fontsource/inter`)
- **SEO** (`@astrojs/sitemap`, balises canoniques, Open Graph, JSON-LD, `robots.txt`)

## Structure du projet

```text
├── public/
│   ├── brand/          # Déclinaisons SVG officielles du logo WEBORA
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/images/  # Photographies optimisées au build en WebP
│   ├── components/     # Header, Footer, Logo, CTA, Cards, FAQ, ContactForm, FloatingWhatsApp
│   ├── config/         # Configuration centralisée (site.ts)
│   ├── data/           # Offres, services, réalisations, FAQ, médias
│   ├── i18n/           # Structure prête pour l'ajout d'autres langues (ex. anglais)
│   ├── layouts/        # BaseLayout.astro
│   ├── pages/          # Accueil, Services (12 sous-pages), Offres, Réalisations, À propos, Contact, Pages légales
│   └── styles/         # global.css (tokens de marque et animations)
└── .env.example
```

## Variables d'environnement

Copiez `.env.example` vers `.env` pour personnaliser ou connecter les variables suivantes :

- `PUBLIC_SITE_URL` : URL canonique du site déployé
- `PUBLIC_CONTACT_EMAIL` : adresse e-mail de réception
- `PUBLIC_WHATSAPP_NUMBER` / `PUBLIC_WHATSAPP_DISPLAY` : numéro WhatsApp officiel
- `PUBLIC_FORM_ENDPOINT` : URL de traitement du formulaire de contact
- `PUBLIC_FACEBOOK_URL`, `PUBLIC_LINKEDIN_URL`, `PUBLIC_INSTAGRAM_URL` : réseaux sociaux (optionnels)

## Commandes

| Commande | Action |
| :--- | :--- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Démarre le serveur de développement local |
| `npm run build` | Compile le site statique dans `dist/` |
| `npm run preview` | Prévisualise le build de production |
