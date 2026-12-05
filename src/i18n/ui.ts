export type Locale = 'fr' | 'en';

export const DEFAULT_LOCALE: Locale = 'fr';

export interface NavItem {
  label: string;
  href: string;
}

export const UI_TRANSLATIONS = {
  fr: {
    nav: [
      { label: 'Accueil', href: '/' },
      { label: 'Nos services', href: '/services' },
      { label: 'Nos offres', href: '/offres' },
      { label: 'Réalisations', href: '/realisations' },
      { label: 'À propos', href: '/a-propos' },
      { label: 'Contact', href: '/contact' },
    ] satisfies NavItem[],
    ctaPrimary: 'Parler de mon projet',
    ctaDiscoverOffers: 'Découvrir nos offres',
    ctaStartProject: 'Démarrer mon projet',
    footer: {
      navigationTitle: 'Navigation',
      servicesTitle: 'Services clés',
      offersTitle: 'Nos formules',
      contactTitle: 'Contact & Zone',
      legalTitle: 'Informations légales',
      copyright: 'WEBORA. Tous droits réservés.',
    },
  },
  // Structure prête pour l'ajout ultérieur de la version anglaise
  en: {
    nav: [
      { label: 'Home', href: '/en/' },
      { label: 'Services', href: '/en/services' },
      { label: 'Pricing', href: '/en/pricing' },
      { label: 'Work', href: '/en/work' },
      { label: 'About', href: '/en/about' },
      { label: 'Contact', href: '/en/contact' },
    ] satisfies NavItem[],
    ctaPrimary: 'Discuss my project',
    ctaDiscoverOffers: 'Explore packages',
    ctaStartProject: 'Start my project',
    footer: {
      navigationTitle: 'Navigation',
      servicesTitle: 'Key Services',
      offersTitle: 'Packages',
      contactTitle: 'Contact & Region',
      legalTitle: 'Legal',
      copyright: 'WEBORA. All rights reserved.',
    },
  },
} as const;

export function getTranslations(locale: Locale = DEFAULT_LOCALE) {
  return UI_TRANSLATIONS[locale];
}
