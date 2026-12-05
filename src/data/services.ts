import type { MediaKey } from './media';

export type ServiceCategory =
  | 'Conception & Design'
  | 'Visibilité & Acquisition'
  | 'Infrastructure & Fiabilité'
  | 'Contenus & Conversion';

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  featured: boolean;
  summary: string;
  image: MediaKey;
  problem: string;
  solution: string;
  concreteActions: string[];
  deliverables: string[];
  benefits: string[];
  modalities: string;
  externalDependencies?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'creation-site-web',
    title: 'Création de sites web',
    shortTitle: 'Sites web vitrines',
    category: 'Conception & Design',
    featured: true,
    summary:
      'Des sites clairs, rapides et adaptés aux smartphones pour présenter votre activité avec sérieux et déclencher des prises de contact.',
    image: 'heroEntrepreneur',
    problem:
      'Beaucoup d’entreprises comptent uniquement sur une page sociale difficile à retrouver ou sur le bouche-à-oreille. Lorsqu’un prospect cherche à vérifier votre sérieux, l’absence de site officiel freine sa confiance.',
    solution:
      'WEBORA conçoit votre site vitrine de A à Z : structuration du message commercial, design sur mesure, adaptation mobile prioritaire et mise en ligne sécurisée en HTTPS.',
    concreteActions: [
      'Cadrage de votre activité, de vos services et de vos objectifs commerciaux',
      'Architecture claire des pages pour guider le visiteur vers le contact',
      'Design sobre aligné avec votre secteur (hôtellerie, BTP, commerce, services)',
      'Intégration des boutons WhatsApp, appel direct, carte Google Maps et formulaire',
      'Optimisation des performances, des images et du référencement technique initial',
    ],
    deliverables: [
      'Site web responsive (mobile, tablette, ordinateur)',
      'Textes structurés et mis en forme à partir de vos informations',
      'Certificat SSL / HTTPS actif et liens de contact vérifiés',
      'Série(s) de corrections incluses selon la formule choisie',
    ],
    benefits: [
      'Une vitrine accessible 24h/24 pour vos clients et partenaires',
      'Une image crédible face aux donneurs d’ordre et institutions',
      'Des demandes de renseignements simplifiées via WhatsApp ou formulaire',
    ],
    modalities:
      'Inclus selon le périmètre dans les formules START (one-page), BUSINESS (jusqu’à 4 pages) et PREMIUM (jusqu’à 6 pages bilingues).',
  },
  {
    slug: 'boutique-en-ligne',
    title: 'Boutiques en ligne',
    shortTitle: 'Boutiques & catalogues',
    category: 'Conception & Design',
    featured: true,
    summary:
      'Présentez vos articles, tailles, tarifs et disponibilités dans un catalogue fluide qui facilite les commandes par WhatsApp ou devis.',
    image: 'boutiqueInterior',
    problem:
      'Envoyer des dizaines de photos en vrac dans des discussions fait perdre du temps au commerçant et décourage les acheteurs qui veulent comparer vos produits.',
    solution:
      'Nous mettons en place une boutique ou un catalogue structuré par catégories, avec fiches produits lisibles, photos optimisées et parcours de commande adapté au marché local.',
    concreteActions: [
      'Organisation claire des catégories, produits, variantes et prix en FCFA',
      'Mise en valeur des fiches articles avec photographies nettes',
      'Parcours de commande simplifié vers WhatsApp ou formulaire de panier/devis',
      'Préparation des pages clés (livraison, modalités de paiement, contact boutique)',
    ],
    deliverables: [
      'Catalogue ou boutique responsive structurée par catégories',
      'Fiches produits détaillées et optimisées pour le chargement mobile',
      'Bouton de commande directe par article vers WhatsApp ou e-mail',
    ],
    benefits: [
      'Gain de temps quotidien : un seul lien regroupe tout votre stock présenté',
      'Meilleure valorisation de vos marques et collections',
      'Commandes mieux qualifiées avec référence produit et quantité',
    ],
    modalities:
      'Catalogue structuré accessible dans WEBORA PREMIUM ; les passerelles de paiement en ligne spécialisées (Mobile Money, cartes bancaires) via agrégateur agréé font l’objet d’un devis séparé.',
    externalDependencies:
      'Tout prestataire tiers de paiement en ligne ou de logistique nécessite un compte marchand validé auprès de l’opérateur concerné.',
  },
  {
    slug: 'identite-visuelle',
    title: 'Identité visuelle et design',
    shortTitle: 'Identité visuelle',
    category: 'Conception & Design',
    featured: true,
    summary:
      'Harmonisez votre logo, vos couleurs, vos typographies et la présentation de vos supports pour inspirer confiance dès le premier regard.',
    image: 'boutiqueFashion',
    problem:
      'Un site web perd en impact lorsque le logo est flou, les couleurs incohérentes ou la mise en page improvisée.',
    solution:
      'Nous bâtissons une direction visuelle nette et exploitable partout : palette structurée, choix typographiques lisibles, gabarits web cohérents et déclinaisons propres.',
    concreteActions: [
      'Définition ou mise en cohérence de la palette de couleurs et des polices',
      'Création ou vectorisation propre du logotype et des icônes de base',
      'Harmonisation graphique de l’ensemble des pages et aperçus sociaux',
    ],
    deliverables: [
      'Charte visuelle synthétique (couleurs, typographies, principes d’usage)',
      'Fichiers vectoriels et formats web prêts pour le site et les réseaux',
      'Favicon et visuel de partage social (Open Graph)',
    ],
    benefits: [
      'Distinction immédiate par rapport aux concurrents génériques',
      'Cohérence entre votre site, vos cartes de visite et vos profils sociaux',
    ],
    modalities:
      'Harmonisation intégrée à la conception web ou refonte complète d’identité sur devis selon l’étendue des supports souhaités.',
  },
  {
    slug: 'referencement-seo',
    title: 'Référencement SEO',
    shortTitle: 'Référencement SEO',
    category: 'Visibilité & Acquisition',
    featured: false,
    summary:
      'Structure technique propre, balisage sémantique et contenus organisés pour aider Google à comprendre et indexer votre activité.',
    image: 'creativeWorkspace',
    problem:
      'Avoir un beau site ne suffit pas s’il reste techniquement illisible pour les moteurs de recherche ou trop lent sur connexion mobile.',
    solution:
      'WEBORA applique les fondamentaux rigoureux du SEO technique et éditorial : hiérarchie des titres, métadonnées uniques, vitesse de chargement, sitemap et données structurées.',
    concreteActions: [
      'Structuration des balises H1/H2/H3, URL propres et balises canoniques',
      'Rédaction de titres et méta-descriptions uniques par page',
      'Optimisation du poids des images et des temps de réponse',
      'Génération du sitemap XML, robots.txt et données structurées adaptées',
      'Configuration initiale de Google Search Console (selon formule)',
    ],
    deliverables: [
      'Architecture technique conforme aux standards d’indexation',
      'Métadonnées SEO et Open Graph configurées sur chaque page',
      'Connexion initiale à Google Search Console (BUSINESS & PREMIUM)',
    ],
    benefits: [
      'Meilleure compréhension de vos métiers et zones géographiques par Google',
      'Base saine et durable sans techniques risquées ni promesses trompeuses',
    ],
    modalities:
      'Inclus par paliers dans START, BUSINESS et PREMIUM. Le référencement naturel est un travail progressif : WEBORA ne garantit jamais une position chiffrée artificielle sur Google.',
  },
  {
    slug: 'visibilite-locale',
    title: 'Référencement local',
    shortTitle: 'Visibilité locale',
    category: 'Visibilité & Acquisition',
    featured: false,
    summary:
      'Facilitez la venue de vos clients de proximité grâce à une présence locale cohérente, des itinéraires clairs et des repères géographiques fiables.',
    image: 'cafeCommerce',
    problem:
      'Des clients situés dans votre propre ville ou quartier ne trouvent ni vos horaires exacts, ni votre localisation précise, ni un numéro fiable.',
    solution:
      'Nous relions votre site à vos informations géographiques réelles (Google Maps, zone d’intervention, horaires, contact rapide) pour convertir la recherche locale en visite ou appel.',
    concreteActions: [
      'Intégration propre de votre localisation Google Maps sur le site',
      'Structuration claire des villes, quartiers et zones desservies',
      'Mise en avant des horaires, numéros d’appel et boutons d’itinéraire',
      'Conseils pratiques pour aligner votre fiche d’établissement Google',
    ],
    deliverables: [
      'Section localisation interactive et repères d’accès sur votre site',
      'Cohérence des informations de contact et zone géographique',
      'Liste de vérification pour votre fiche d’établissement locale',
    ],
    benefits: [
      'Plus de facilité pour les clients qui veulent vous rejoindre ou commander près de chez eux',
      'Réduction des appels perdus pour demander l’adresse',
    ],
    modalities:
      'Intégré dès la formule START (Google Maps) et renforcé sur demande. La validation d’une fiche Google Business Profile reste soumise aux règles de vérification de Google.',
  },
  {
    slug: 'hebergement-domaine',
    title: 'Hébergement et noms de domaine',
    shortTitle: 'Hébergement & domaines',
    category: 'Infrastructure & Fiabilité',
    featured: false,
    summary:
      'Accompagnement transparent pour choisir, enregistrer et configurer votre nom de domaine et un hébergement fiable à votre nom.',
    image: 'modernArchitecture',
    problem:
      'DNS, certificats SSL, renouvellements et serveurs forment un jargon technique qui expose souvent les entreprises à des coupures ou à la perte de leur domaine.',
    solution:
      'Nous prenons en charge la configuration technique tout en garantissant que le nom de domaine et les comptes principaux restent enregistrés sous votre contrôle.',
    concreteActions: [
      'Vérification de disponibilité et conseil sur l’extension (.com, .cm, .org, etc.)',
      'Configuration DNS complète et activation du certificat HTTPS',
      'Mise en place de l’hébergement adapté au trafic et aux besoins du site',
      'Transmission claire des accès et rappels de propriété client',
    ],
    deliverables: [
      'Configuration DNS opérationnelle et site accessible en HTTPS',
      'Documentation simplifiée de vos accès et échéances de renouvellement',
    ],
    benefits: [
      'Aucune manipulation technique complexe à gérer de votre côté',
      'Propriété et maîtrise conservées sur votre identité numérique',
    ],
    modalities:
      'Prestation d’accompagnement et configuration ; l’achat ou renouvellement annuel du nom de domaine et d’un hébergement premium auprès des fournisseurs tiers est facturé séparément ou sur devis.',
    externalDependencies:
      'Dépend des bureaux d’enregistrement (registrars) et hébergeurs tiers sélectionnés pour le projet.',
  },
  {
    slug: 'emails-professionnels',
    title: 'Adresses e-mail professionnelles',
    shortTitle: 'E-mails professionnels',
    category: 'Infrastructure & Fiabilité',
    featured: false,
    summary:
      'Remplacez les adresses génériques par une messagerie au nom de votre entreprise (ex. contact@votre-entreprise) pour crédibiliser chaque échange.',
    image: 'teamMeeting',
    problem:
      'Envoyer un devis ou une facture depuis une adresse personnelle gratuite affaiblit l’image professionnelle auprès des clients exigeants et des entreprises.',
    solution:
      'Nous configurons vos adresses e-mail rattachées à votre nom de domaine avec les enregistrements de délivrabilité essentiels (SPF, DKIM) pour limiter le classement en spam.',
    concreteActions: [
      'Création des boîtes souhaitées (contact@, direction@, devis@, etc.)',
      'Paramétrage DNS de sécurité et de délivrabilité (MX, SPF, DKIM)',
      'Accompagnement à la connexion sur ordinateur et smartphone',
    ],
    deliverables: [
      'Adresses e-mail professionnelles fonctionnelles sur votre domaine',
      'Guide simple de connexion sur téléphone et ordinateur',
    ],
    benefits: [
      'Crédibilité immédiate dans vos devis, factures et appels d’offres',
      'Meilleure délivrabilité de vos messages professionnels',
    ],
    modalities:
      'Option proposée séparément sur devis selon le nombre de boîtes et le fournisseur de messagerie retenu.',
    externalDependencies:
      'Les abonnements de messagerie payants (Google Workspace, Zoho Mail ou offres hébergeur) sont souscrits auprès du prestataire tiers choisi.',
  },
  {
    slug: 'maintenance',
    title: 'Maintenance et assistance',
    shortTitle: 'Maintenance & support',
    category: 'Infrastructure & Fiabilité',
    featured: false,
    summary:
      'Gardez un site toujours à jour, sécurisé et fiable après sa mise en ligne grâce à un suivi technique et éditorial réactif.',
    image: 'engineerSite',
    problem:
      'Un site laissé à l’abandon finit par afficher des tarifs obsolètes, des liens cassés ou des dysfonctionnements lors d’une mise à jour technique.',
    solution:
      'WEBORA reste à vos côtés après la publication pour assurer les vérifications, les sauvegardes et les mises à jour courantes de vos pages.',
    concreteActions: [
      'Surveillance de disponibilité et vérification du certificat HTTPS',
      'Mises à jour de textes, tarifs, photos, horaires ou actualités sur demande',
      'Sauvegardes régulières et interventions correctives rapides',
    ],
    deliverables: [
      'Suivi périodique de bon fonctionnement et sauvegardes',
      'Canal d’assistance dédié pour vos demandes de modifications',
    ],
    benefits: [
      'Tranquillité d’esprit durable : vous n’êtes jamais seul après la livraison',
      'Site toujours aligné avec l’actualité réelle de votre entreprise',
    ],
    modalities:
      'Assistance post-livraison incluse pendant la période de lancement puis modalités de maintenance adaptées sur devis selon la fréquence des mises à jour.',
  },
  {
    slug: 'contenu-digital',
    title: 'Contenus et rédaction web',
    shortTitle: 'Contenus & rédaction',
    category: 'Contenus & Conversion',
    featured: false,
    summary:
      'Des textes clairs, humains et orientés client qui expliquent précisément ce que vous faites sans jargon inutile.',
    image: 'serviceConsulting',
    problem:
      'De nombreux entrepreneurs savent parfaitement expliquer leur métier à l’oral mais peinent à rédiger des pages structurées qui convainquent en quelques secondes.',
    solution:
      'À partir d’un échange simple ou de vos documents existants, nous rédigeons et structurons vos pages en français (et en anglais simple dans la formule PREMIUM).',
    concreteActions: [
      'Entretien de cadrage pour recueillir votre offre, vos atouts et vos questions clients',
      'Rédaction orientée bénéfices : titres percutants, paragraphes courts, appels à l’action clairs',
      'Relecture orthographique et adaptation de la longueur à l’affichage mobile',
    ],
    deliverables: [
      'Ensemble des textes du site prêts à publier et validés avec vous',
      'Titres et accroches adaptés au référencement naturel',
    ],
    benefits: [
      'Vous n’avez pas à rédiger seul devant une page blanche',
      'Un discours professionnel qui rassure et facilite la prise de décision',
    ],
    modalities:
      'Structuration des contenus fournis incluse dans nos formules ; rédaction complète ou traduction étendue au-delà de la limite contractuelle sur devis.',
  },
  {
    slug: 'reservation-devis',
    title: 'Réservation et demandes de devis',
    shortTitle: 'Réservation & devis',
    category: 'Contenus & Conversion',
    featured: false,
    summary:
      'Transformez vos visiteurs en prospects qualifiés grâce à des parcours structurés de réservation de table, chambre ou demande de devis.',
    image: 'hotelLobby',
    problem:
      'Un simple numéro sans contexte oblige à poser cinq questions par téléphone avant de connaître la date, le besoin ou le budget d’un prospect.',
    solution:
      'Nous concevons des formulaires ciblés qui collectent les informations utiles dès le départ et transmettent la demande vers WhatsApp ou votre messagerie.',
    concreteActions: [
      'Définition des champs essentiels selon votre métier (date, prestation, volume)',
      'Validation des saisies pour éviter les demandes inexploitables',
      'Routage vers votre adresse e-mail ou ouverture pré-remplie sur WhatsApp',
    ],
    deliverables: [
      'Formulaire de demande de devis ou de réservation structuré',
      'Messages de confirmation et de vérification des champs',
    ],
    benefits: [
      'Moins d’allers-retours inutiles avant d’établir un devis',
      'Réactivité accrue pour les hôtels, restaurants et prestataires BTP/services',
    ],
    modalities:
      'Inclus dans WEBORA PREMIUM pour le routage simple ; les moteurs de réservation temps réel avec calendrier multi-chambres ou paiement intégré relèvent d’un devis spécifique.',
  },
  {
    slug: 'photographie-professionnelle',
    title: 'Photographie professionnelle',
    shortTitle: 'Photographie métier',
    category: 'Contenus & Conversion',
    featured: false,
    summary:
      'Valorisez vos locaux, vos équipes, vos plats ou vos réalisations avec des images authentiques qui remplacent avantageusement les visuels génériques.',
    image: 'photographerStudio',
    problem:
      'Des photos sombres, floues ou prises à la hâte au téléphone dévalorisent immédiatement un restaurant, un hôtel ou une boutique soignée.',
    solution:
      'Nous vous conseillons sur le cadrage et organisons, lorsque cela est souhaité et disponible dans votre zone, une prise de vue dédiée avec des partenaires qualifiés.',
    concreteActions: [
      'Repérage des visuels indispensables (façade, équipe, produits phares, ambiance)',
      'Coordination de la séance photo avec un photographe partenaire si demandée',
      'Tri, retouche colorimétrique sobre et optimisation des fichiers pour le web',
    ],
    deliverables: [
      'Sélection de photographies optimisées pour le site et les réseaux sociaux',
      'Recadrages adaptés aux formats desktop et mobile',
    ],
    benefits: [
      'Votre entreprise montre son vrai visage et inspire immédiatement confiance',
      'Impact visuel nettement supérieur sur les pages d’accueil et réalisations',
    ],
    modalities:
      'Prestation optionnelle sur devis séparé selon la ville, le nombre de clichés et l’intervention d’un photographe partenaire.',
    externalDependencies:
      'Réalisée en collaboration avec des photographes partenaires selon disponibilité géographique.',
  },
  {
    slug: 'integrations-outils',
    title: 'Intégrations et outils numériques',
    shortTitle: 'Intégrations digitales',
    category: 'Contenus & Conversion',
    featured: false,
    summary:
      'Connectez votre site aux outils utiles à votre quotidien : mesure d’audience, WhatsApp Business, cartes, formulaires et suivi des conversions.',
    image: 'restaurantChef',
    problem:
      'Multiplier des outils isolés crée des frictions et empêche de savoir d’où viennent les demandes de contact.',
    solution:
      'Nous intégrons uniquement les outils pertinents et conformes aux règles de confidentialité afin de fluidifier votre organisation sans alourdir le site.',
    concreteActions: [
      'Connexion propre de Google Search Console et d’outils analytiques configurés avec soin',
      'Intégration des boutons WhatsApp avec messages contextuels par page',
      'Connexion de formulaires à vos flux de réception existants',
    ],
    deliverables: [
      'Intégrations testées et documentées sans ralentir les pages',
      'Suivi des clics et conversions de contact (formule PREMIUM)',
    ],
    benefits: [
      'Visibilité claire sur l’intérêt généré par votre site',
      'Parcours fluide entre votre site et vos canaux de discussion quotidiens',
    ],
    modalities:
      'Configuration de base intégrée dans BUSINESS et PREMIUM ; intégrations avancées avec CRM, ERP ou API externes réalisées sur devis.',
    externalDependencies:
      'Les éventuels abonnements à des logiciels ou API tierces restent souscrits par l’entreprise cliente.',
  },
];

export const FEATURED_SERVICES = SERVICES.filter((s) => s.featured);
export const SECONDARY_SERVICES = SERVICES.filter((s) => !s.featured);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
