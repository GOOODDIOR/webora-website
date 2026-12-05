export interface SiteContactConfig {
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  formEndpoint: string;
  siteUrl: string;
  cityRegion: string;
  socials: {
    facebook: string;
    linkedin: string;
    instagram: string;
  };
}

const DEFAULT_WHATSAPP_NUMBER = '237692642253';
const DEFAULT_WHATSAPP_DISPLAY = '+237 692 64 22 53';
const DEFAULT_CONTACT_EMAIL = 'gooddior113@gmail.com';

const rawWhatsapp = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? DEFAULT_WHATSAPP_NUMBER).replace(
  /[^\d]/g,
  ''
);
const rawEmail = (import.meta.env.PUBLIC_CONTACT_EMAIL ?? DEFAULT_CONTACT_EMAIL).trim();

export const SITE_CONFIG = {
  brand: {
    name: 'WEBORA',
    tagline: "Votre entreprise mérite d'être visible.",
    secondaryTagline: 'Créez. Présentez. Gagnez.',
    promise: 'Vous vous occupez de votre activité. Nous nous occupons de votre présence en ligne.',
    positioning:
      'WEBORA est une agence digitale qui rend les services web professionnels accessibles aux entreprises africaines.',
    defaultLocale: 'fr' as const,
    supportedLocales: ['fr'] as const,
  },
  contact: {
    email: rawEmail,
    whatsappNumber: rawWhatsapp,
    whatsappDisplay: (import.meta.env.PUBLIC_WHATSAPP_DISPLAY ?? DEFAULT_WHATSAPP_DISPLAY).trim(),
    formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT ?? '').trim(),
    siteUrl: (import.meta.env.PUBLIC_SITE_URL ?? 'https://webora.agency').trim(),
    cityRegion: 'Cameroun · Afrique francophone',
    socials: {
      facebook: (import.meta.env.PUBLIC_FACEBOOK_URL ?? '').trim(),
      linkedin: (import.meta.env.PUBLIC_LINKEDIN_URL ?? '').trim(),
      instagram: (import.meta.env.PUBLIC_INSTAGRAM_URL ?? '').trim(),
    },
  } satisfies SiteContactConfig,
  markets: [
    'Cameroun',
    'Afrique francophone',
    'Marchés anglophones (à venir)',
    'Rwanda (moyen terme)',
  ],
} as const;

export function buildWhatsAppUrl(message: string): string | null {
  const number = SITE_CONFIG.contact.whatsappNumber;
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string | null {
  const email = SITE_CONFIG.contact.email;
  if (!email) return null;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
