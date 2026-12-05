import type { MediaKey } from './media';

export type ProjectCategory =
  | 'Hôtels'
  | 'Restaurants'
  | 'Boutiques'
  | 'Entreprises'
  | 'Services professionnels';

export const PROJECT_CATEGORIES: readonly ('Tous' | ProjectCategory)[] = [
  'Tous',
  'Hôtels',
  'Restaurants',
  'Boutiques',
  'Entreprises',
  'Services professionnels',
] as const;

export interface ProjectConcept {
  slug: string;
  title: string;
  category: ProjectCategory;
  sectorLabel: string;
  badge: 'Concept de démonstration';
  recommendedOffer: string;
  summary: string;
  conceptObjective: string;
  coverImage: MediaKey;
  secondaryImage: MediaKey;
  screens: string[];
  hasMobileVersion: boolean;
  mockup: {
    domain: string;
    brandColor: string;
    accentColor: string;
    heroTag: string;
    heroHeadline: string;
    heroCta: string;
    sections: { title: string; detail: string }[];
    mobileQuickAction: string;
  };
}

export const PROJECTS: ProjectConcept[] = [
  {
    slug: 'residence-horizon-kribi',
    title: 'Résidence Horizon',
    category: 'Hôtels',
    sectorLabel: 'Hôtel & Maison d’hôtes',
    badge: 'Concept de démonstration',
    recommendedOffer: 'WEBORA PREMIUM',
    summary:
      'Maquette conceptuelle bilingue pensée pour valoriser les suites, les tarifs transparents en FCFA et simplifier les demandes de séjour par WhatsApp ou formulaire.',
    conceptObjective:
      "Démontrer comment un établissement hôtelier indépendant peut présenter ses chambres, son cadre et ses services sans dépendre uniquement des plateformes à forte commission.",
    coverImage: 'hotelLobby',
    secondaryImage: 'hotelSuite',
    screens: [
      'Page d’accueil éditoriale avec sélection de suites',
      'Catalogue détaillé des chambres et équipements',
      'Formulaire de demande de séjour & itinéraire Maps',
      'Vue mobile avec appel réception et WhatsApp direct',
    ],
    hasMobileVersion: true,
    mockup: {
      domain: 'residence-horizon.exemple',
      brandColor: '#17142F',
      accentColor: '#FFBD45',
      heroTag: 'Hôtellerie · Séjours & Affaires',
      heroHeadline: 'Suites calmes et hospitalité soignée à deux pas du littoral.',
      heroCta: 'Demander une disponibilité',
      sections: [
        { title: 'Suite Océan', detail: '45 000 FCFA / nuit · Climatisation, Wi-Fi fibre, petit-déjeuner' },
        { title: 'Chambre Exécutive', detail: '32 000 FCFA / nuit · Bureau dédié, accès lounge' },
      ],
      mobileQuickAction: 'Réserver par WhatsApp',
    },
  },
  {
    slug: 'table-debene',
    title: "Table d'Ébène",
    category: 'Restaurants',
    sectorLabel: 'Restaurant & Établissement alimentaire',
    badge: 'Concept de démonstration',
    recommendedOffer: 'WEBORA BUSINESS',
    summary:
      'Démonstration de site vitrine chaleureux mettant en avant la carte, l’ambiance de salle, les horaires et la réservation de table en deux clics sur mobile.',
    conceptObjective:
      'Permettre à un restaurant urbain ou traiteur de publier un menu toujours lisible sur smartphone au lieu d’un PDF difficile à zoomer.',
    coverImage: 'restaurantDining',
    secondaryImage: 'restaurantChef',
    screens: [
      'Accueil immersif avec horaires et réservation rapide',
      'Carte structurée par entrées, plats et formules midi',
      'Page événements privés & service traiteur',
      'Version mobile avec itinéraire Google Maps immédiat',
    ],
    hasMobileVersion: true,
    mockup: {
      domain: 'table-debene.exemple',
      brandColor: '#17142F',
      accentColor: '#FFBD45',
      heroTag: 'Cuisine contemporaine · Sur place & Traiteur',
      heroHeadline: 'Des produits frais cuisinés chaque matin, à savourer en salle.',
      heroCta: 'Réserver une table',
      sections: [
        { title: 'Menu du midi', detail: 'Entrée + Plat du jour · 8 500 FCFA' },
        { title: 'Service Traiteur', detail: 'Devis pour séminaires et réceptions familiales' },
      ],
      mobileQuickAction: 'Appeler le restaurant',
    },
  },
  {
    slug: 'atelier-kora',
    title: 'Atelier Kora',
    category: 'Boutiques',
    sectorLabel: 'Boutique de vêtements & Prêt-à-porter',
    badge: 'Concept de démonstration',
    recommendedOffer: 'WEBORA PREMIUM',
    summary:
      'Concept de boutique en ligne épurée pour marque de prêt-à-porter : collections classées par pièces, guide des tailles et commande directe sur WhatsApp.',
    conceptObjective:
      'Montrer comment une boutique moderne peut transformer ses visites Instagram en catalogue organisé avec prix clairs et fiches produits soignées.',
    coverImage: 'boutiqueInterior',
    secondaryImage: 'boutiqueFashion',
    screens: [
      'Vitrine de collection saisonnière grand format',
      'Catalogue filtrable (Chemises, Ensembles, Accessoires)',
      'Fiche article avec guide des tailles et disponibilité',
      'Panier de commande rapide envoyé sur WhatsApp',
    ],
    hasMobileVersion: true,
    mockup: {
      domain: 'atelier-kora.exemple',
      brandColor: '#5628DB',
      accentColor: '#FFBD45',
      heroTag: 'Prêt-à-porter · Création locale',
      heroHeadline: 'Coupes contemporaines et matières respirantes pensées pour durer.',
      heroCta: 'Voir la collection',
      sections: [
        { title: 'Veste Lin Structurée', detail: '28 000 FCFA · Tailles S à XL' },
        { title: 'Chemise Col Officier', detail: '16 500 FCFA · Coton tissé' },
      ],
      mobileQuickAction: 'Commander cet article',
    },
  },
  {
    slug: 'batir-structure-afrique',
    title: 'Bâtir & Structure',
    category: 'Entreprises',
    sectorLabel: 'Entreprise de construction & Maintenance',
    badge: 'Concept de démonstration',
    recommendedOffer: 'WEBORA BUSINESS',
    summary:
      'Architecture institutionnelle sobre dédiée aux acteurs du BTP, de la rénovation et de la maintenance technique : domaines d’intervention, références visuelles et demande de devis.',
    conceptObjective:
      'Donner aux entreprises de construction et de génie civil une présence digitale sérieuse qui rassure promoteurs, particuliers et maîtres d’ouvrage.',
    coverImage: 'constructionSite',
    secondaryImage: 'modernArchitecture',
    screens: [
      'Présentation institutionnelle & pôles d’expertise',
      'Fiches métiers : gros œuvre, second œuvre, maintenance',
      'Galerie chantiers avant / après',
      'Formulaire de demande de visite technique',
    ],
    hasMobileVersion: true,
    mockup: {
      domain: 'batir-structure.exemple',
      brandColor: '#17142F',
      accentColor: '#5628DB',
      heroTag: 'Construction · Rénovation · Maintenance',
      heroHeadline: 'Des ouvrages suivis avec rigueur, de l’étude technique à la livraison.',
      heroCta: 'Demander un devis technique',
      sections: [
        { title: 'Gros œuvre & Bâtiment', detail: 'Immeubles résidentiels, bureaux et locaux commerciaux' },
        { title: 'Maintenance préventive', detail: 'Contrats d’entretien pour entreprises et copropriétés' },
      ],
      mobileQuickAction: 'Planifier une visite',
    },
  },
  {
    slug: 'cabinet-clarte-conseil',
    title: 'Cabinet Clarté',
    category: 'Services professionnels',
    sectorLabel: 'Prestataire de services & Conseil',
    badge: 'Concept de démonstration',
    recommendedOffer: 'WEBORA START / BUSINESS',
    summary:
      'Interface claire et structurée pour cabinet de conseil, comptabilité ou prestataire B2B souhaitant expliquer ses missions et faciliter la prise de rendez-vous.',
    conceptObjective:
      'Illustrer comment un prestataire indépendant ou un cabinet de services peut inspirer confiance dès le premier contact grâce à un discours limpide.',
    coverImage: 'serviceConsulting',
    secondaryImage: 'teamMeeting',
    screens: [
      'Positionnement clair et domaines d’accompagnement',
      'Détail des missions et public accompagné',
      'FAQ pratique sur la collaboration et les honoraires',
      'Prise de rendez-vous simplifiée sur ordinateur et mobile',
    ],
    hasMobileVersion: true,
    mockup: {
      domain: 'cabinet-clarte.exemple',
      brandColor: '#5628DB',
      accentColor: '#FFBD45',
      heroTag: 'Conseil & Gestion pour PME',
      heroHeadline: 'Structurez votre gestion et gagnez en visibilité sur vos décisions.',
      heroCta: 'Prendre rendez-vous',
      sections: [
        { title: 'Accompagnement PME', detail: 'Organisation administrative, suivi de trésorerie et conformité' },
        { title: 'Création d’entreprise', detail: 'Cadrage du dossier et lancement opérationnel' },
      ],
      mobileQuickAction: 'Écrire au cabinet',
    },
  },
];
