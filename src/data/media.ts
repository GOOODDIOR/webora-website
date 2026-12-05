import type { ImageMetadata } from 'astro';

import heroEntrepreneur from '../assets/images/hero-entrepreneur.jpg';
import teamMeeting from '../assets/images/team-meeting.jpg';
import businessOwner from '../assets/images/business-owner.jpg';
import boutiqueInterior from '../assets/images/boutique-interior.jpg';
import boutiqueFashion from '../assets/images/boutique-fashion.jpg';
import cafeCommerce from '../assets/images/cafe-commerce.jpg';
import restaurantDining from '../assets/images/restaurant-dining.jpg';
import restaurantChef from '../assets/images/restaurant-chef.jpg';
import hotelLobby from '../assets/images/hotel-lobby.jpg';
import hotelSuite from '../assets/images/hotel-suite.jpg';
import constructionSite from '../assets/images/construction-site.jpg';
import engineerSite from '../assets/images/engineer-site.jpg';
import modernArchitecture from '../assets/images/modern-architecture.jpg';
import creativeWorkspace from '../assets/images/creative-workspace.jpg';
import photographerStudio from '../assets/images/photographer-studio.jpg';
import serviceConsulting from '../assets/images/service-consulting.jpg';

export interface MediaAsset {
  src: ImageMetadata;
  alt: string;
}

export const MEDIA = {
  heroEntrepreneur: {
    src: heroEntrepreneur,
    alt: "Entrepreneures africaines travaillant autour d'ordinateurs portables dans un bureau lumineux",
  },
  teamMeeting: {
    src: teamMeeting,
    alt: 'Entrepreneure travaillant sur tablette dans un espace professionnel vitré',
  },
  businessOwner: {
    src: businessOwner,
    alt: "Portrait d'un dirigeant d'entreprise africain confiant",
  },
  boutiqueInterior: {
    src: boutiqueInterior,
    alt: 'Intérieur contemporain d’une boutique de vêtements et portants minimalistes',
  },
  boutiqueFashion: {
    src: boutiqueFashion,
    alt: 'Espace de vente moderne avec collections de prêt-à-porter et lumière naturelle',
  },
  cafeCommerce: {
    src: cafeCommerce,
    alt: 'Comptoir de café et commerce alimentaire moderne avec éclairage chaleureux',
  },
  restaurantDining: {
    src: restaurantDining,
    alt: 'Salle de restaurant élégante avec boiseries et luminaires modernes',
  },
  restaurantChef: {
    src: restaurantChef,
    alt: 'Salle panoramique de restaurant avec banquettes en cuir et vue urbaine',
  },
  hotelLobby: {
    src: hotelLobby,
    alt: "Réception d'hôtel boutique en marbre noir et laiton doré",
  },
  hotelSuite: {
    src: hotelSuite,
    alt: 'Hall lumineux de maison d’hôtes avec mobilier en bois et plantes vertes',
  },
  constructionSite: {
    src: constructionSite,
    alt: 'Architecte et maître d’œuvre étudiant des plans techniques sur table',
  },
  engineerSite: {
    src: engineerSite,
    alt: 'Ingénieur consultant des schémas techniques et plans de maintenance',
  },
  modernArchitecture: {
    src: modernArchitecture,
    alt: 'Façade contemporaine d’un bâtiment commercial et résidentiel',
  },
  creativeWorkspace: {
    src: creativeWorkspace,
    alt: 'Poste de conception digitale avec ordinateur portable, carnet et smartphone',
  },
  photographerStudio: {
    src: photographerStudio,
    alt: 'Studio de photographie équipé de boîtes à lumière pour prises de vue professionnelles',
  },
  serviceConsulting: {
    src: serviceConsulting,
    alt: 'Séance de travail collaborative autour d’une table de réunion',
  },
} satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof MEDIA;
