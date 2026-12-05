export interface Offer {
  id: 'start' | 'business' | 'premium';
  name: string;
  priceFcfa: number;
  priceFormatted: string;
  positioning: string;
  summary: string;
  targetDelay: string;
  recommended?: boolean;
  isPremium?: boolean;
  revisions: string;
  inheritedLabel?: string;
  highlights: string[];
  features: string[];
  idealFor: string[];
  ctaLabel: string;
}

export interface ExcludedOption {
  title: string;
  description: string;
}

export const OFFERS: Offer[] = [
  {
    id: 'start',
    name: 'WEBORA START',
    priceFcfa: 39900,
    priceFormatted: '39 900 FCFA',
    positioning: 'Une présence professionnelle sur Internet.',
    summary:
      "Idéale pour lancer rapidement une carte de visite digitale claire, crédible et immédiatement actionnable sur mobile.",
    targetDelay: '3 à 5 jours ouvrables',
    revisions: 'Une série de corrections',
    highlights: [
      'Site web one-page professionnel',
      'Bouton WhatsApp, appel & Google Maps',
      'Galerie jusqu’à 6 photos & SEO technique de base',
      'Publication HTTPS & affichage multi-écrans',
    ],
    features: [
      'Site web one-page',
      'Design professionnel',
      "Présentation de l'activité",
      'Présentation des services',
      "Galerie jusqu'à 6 photos",
      'Bouton WhatsApp',
      "Bouton d'appel",
      'Google Maps',
      'Liens vers les réseaux sociaux',
      'Adaptation mobile, tablette et ordinateur',
      'SEO technique de base',
      'Publication HTTPS',
      'Une série de corrections',
    ],
    idealFor: [
      'Entrepreneurs indépendants',
      'Prestataires de services locaux',
      'Commerces de proximité',
    ],
    ctaLabel: 'Choisir WEBORA START',
  },
  {
    id: 'business',
    name: 'WEBORA BUSINESS',
    priceFcfa: 69900,
    priceFormatted: '69 900 FCFA',
    positioning: 'Une vitrine complète pour développer son activité.',
    summary:
      "La formule équilibrée pour présenter vos services en détail, rassurer vos prospects et capter des demandes qualifiées.",
    targetDelay: '5 à 7 jours ouvrables',
    recommended: true,
    revisions: 'Deux séries de corrections',
    inheritedLabel: 'Tout ce qui est inclus dans START, avec :',
    highlights: [
      "Jusqu'à 4 pages structurées & page contact",
      'Formulaire de contact, FAQ & demandes WhatsApp',
      "Galerie jusqu'à 15 photos & SEO individuel des pages",
      'Configuration Search Console & Analytics (selon confidentialité)',
    ],
    features: [
      "Jusqu'à 4 pages",
      "Présentation complète de l'entreprise",
      'Page de services ou produits',
      'Page de contact',
      "Galerie jusqu'à 15 photos",
      'Témoignages clients fournis ou validés',
      'FAQ',
      'Formulaire de contact',
      'Demandes de renseignements par WhatsApp',
      'SEO individuel des pages',
      'Configuration initiale de Search Console',
      'Configuration initiale de Google Analytics sous réserve des paramètres de confidentialité applicables',
      'Deux séries de corrections',
    ],
    idealFor: [
      'PME et cabinets de services',
      'Restaurants et établissements alimentaires',
      'Entreprises de construction et maintenance',
    ],
    ctaLabel: 'Choisir WEBORA BUSINESS',
  },
  {
    id: 'premium',
    name: 'WEBORA PREMIUM',
    priceFcfa: 119900,
    priceFormatted: '119 900 FCFA',
    positioning: 'Une présence digitale complète et personnalisée.',
    summary:
      "Conçue pour les structures souhaitant un site bilingue, un catalogue détaillé et un parcours de réservation ou de devis avancé.",
    targetDelay: '7 à 10 jours ouvrables',
    isPremium: true,
    revisions: 'Deux séries de corrections',
    inheritedLabel: 'Tout ce qui est inclus dans BUSINESS, avec :',
    highlights: [
      "Jusqu'à 6 pages & design personnalisé avancé",
      'Version française et anglaise incluse',
      'Catalogue détaillé & galerie jusqu’à 25 photos',
      'Formulaire de réservation ou devis & suivi des conversions',
    ],
    features: [
      "Jusqu'à 6 pages au total",
      'Design personnalisé plus avancé',
      'Version française et anglaise',
      'Traduction simple des contenus dans une limite contractuelle',
      "Galerie jusqu'à 25 photos",
      'Catalogue détaillé',
      'Présentation détaillée des produits, services ou chambres',
      'Formulaire de réservation ou de demande de devis',
      'Transmission des demandes par WhatsApp ou e-mail',
      'SEO on-page approfondi',
      'Configuration des données structurées adaptées',
      'Suivi des conversions de contact',
      'Assistance à la prise en main',
      'Deux séries de corrections',
    ],
    idealFor: [
      'Hôtels et maisons d’hôtes',
      'Boutiques et marques à catalogue',
      'Organisations opérant en contexte bilingue',
    ],
    ctaLabel: 'Choisir WEBORA PREMIUM',
  },
];

export const EXCLUDED_OPTIONS: ExcludedOption[] = [
  {
    title: 'Nom de domaine',
    description:
      "L'enregistrement et le renouvellement annuel (.com, .cm, .org, etc.) sont facturés directement au tarif du bureau d'enregistrement ou sur devis dédié.",
  },
  {
    title: 'Hébergement premium',
    description:
      "Selon le trafic et les besoins techniques, un hébergement dédié ou managé peut être souscrit séparément.",
  },
  {
    title: 'Adresses e-mail professionnelles payantes',
    description:
      'Les boîtes de messagerie professionnelles (ex. Google Workspace, Zoho Mail ou messagerie sur hébergement) font l’objet d’une prestation ou d’un abonnement distinct.',
  },
  {
    title: 'Services tiers payants',
    description:
      "Tout abonnement logiciel externe (CRM, passerelle API, outil de prise de rendez-vous payant) reste à la charge du client.",
  },
  {
    title: 'Photographie professionnelle',
    description:
      "La prise de vue sur site (locaux, équipes, plats, chambres ou produits) est organisée séparément sur devis selon la ville et l'ampleur.",
  },
  {
    title: 'Publicité en ligne',
    description:
      'Les budgets média et campagnes sponsorisées (Meta Ads, Google Ads) ne sont pas inclus dans les formules de création.',
  },
  {
    title: 'Systèmes de réservation avancés',
    description:
      'Les moteurs de réservation temps réel avec gestion complexe de stocks, calendriers synchronisés ou tarification dynamique nécessitent un devis spécifique.',
  },
  {
    title: 'Paiement en ligne spécialisé',
    description:
      'L’intégration de passerelles Mobile Money (MTN MoMo, Orange Money) ou cartes bancaires dépend des agrégateurs agréés et fait l’objet d’une étude dédiée.',
  },
];

export interface ComparisonRow {
  criterion: string;
  start: string;
  business: string;
  premium: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Tarif forfaitaire',
    start: '39 900 FCFA',
    business: '69 900 FCFA',
    premium: '119 900 FCFA',
  },
  {
    criterion: 'Structure du site',
    start: 'One-page',
    business: "Jusqu'à 4 pages",
    premium: "Jusqu'à 6 pages",
  },
  {
    criterion: 'Délai cible',
    start: '3 à 5 jours ouvrables',
    business: '5 à 7 jours ouvrables',
    premium: '7 à 10 jours ouvrables',
  },
  {
    criterion: 'Galerie photos',
    start: "Jusqu'à 6 photos",
    business: "Jusqu'à 15 photos",
    premium: "Jusqu'à 25 photos",
  },
  {
    criterion: 'Langues',
    start: 'Français',
    business: 'Français',
    premium: 'Français & Anglais',
  },
  {
    criterion: 'Prise de contact',
    start: 'Bouton WhatsApp & appel',
    business: 'Formulaire + WhatsApp + FAQ',
    premium: 'Réservation / devis + routage e-mail & WhatsApp',
  },
  {
    criterion: 'Catalogue / fiches détaillées',
    start: 'Services synthétiques',
    business: 'Page services ou produits',
    premium: 'Catalogue détaillé (produits, services ou chambres)',
  },
  {
    criterion: 'Référencement (SEO)',
    start: 'SEO technique de base',
    business: 'SEO individuel + Search Console',
    premium: 'SEO on-page approfondi + données structurées',
  },
  {
    criterion: 'Suivi & mesure',
    start: '—',
    business: 'Google Analytics initial (selon confidentialité)',
    premium: 'Analytics + suivi des conversions de contact',
  },
  {
    criterion: 'Séries de corrections',
    start: '1 série',
    business: '2 séries',
    premium: '2 séries + assistance prise en main',
  },
];
