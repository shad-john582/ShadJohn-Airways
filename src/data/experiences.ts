import experienceDining from '../assets/images/experience-dining.jpg';
import experienceLounge from '../assets/images/experience-lounge.jpg';
import cabinFirst from '../assets/images/cabin-first.jpg';
import cabinBusiness from '../assets/images/cabin-business.jpg';
import destDubai from '../assets/images/dest-dubai.jpg';
import destParis from '../assets/images/dest-paris.jpg';
import destLondon from '../assets/images/dest-london.jpg';
import type { ExperiencePillar, PromoOffer, TravelExperienceItem } from '../types/airline';

export const WHY_FLY_PILLARS: ExperiencePillar[] = [
  {
    id: 'comfort',
    title: 'Exceptional Comfort',
    subtitle: 'Whisper-Quiet Next-Gen Fleet',
    description:
      'Every A350-1000 and 787-9 Dreamliner features lower cabin altitude, HEPA hospital-grade air filtration, and circadian lighting designed to arrive refreshed.',
    metric: '99.4%',
    metricLabel: 'Fleet Modernity Index',
    iconName: 'armchair',
  },
  {
    id: 'service',
    title: 'Premium Customer Service',
    subtitle: '24/7 Global Concierge',
    description:
      'Multilingual dedicated flight ambassadors assist seamlessly from pre-departure itinerary tailoring to tarmac chauffeur connections.',
    metric: '< 30s',
    metricLabel: 'Concierge Response',
    iconName: 'sparkles',
  },
  {
    id: 'booking',
    title: 'Seamless Booking',
    subtitle: 'Effortless Digital Precision',
    description:
      'Transparent fare tiers, instant cabin comparisons, and frictionless itinerary changes engineered for modern international travelers.',
    metric: '1-Click',
    metricLabel: 'Itinerary Flexibility',
    iconName: 'compass',
  },
  {
    id: 'hospitality',
    title: 'World-Class Hospitality',
    subtitle: 'Culinary & Sommelier Craft',
    description:
      'Seasonal menus created with Michelin-trained culinary directors, paired with vintage champagnes and single-estate specialty teas.',
    metric: '42+',
    metricLabel: 'Curated Cellar Vintages',
    iconName: 'utensils',
  },
  {
    id: 'experience',
    title: 'Exceptional Travel Experience',
    subtitle: 'International Safety & Punctuality',
    description:
      'IOSA-certified operational excellence paired with 94.8% on-time global performance across five continents.',
    metric: '5★',
    metricLabel: 'Service Standard',
    iconName: 'shield',
  },
];

export const TRAVEL_EXPERIENCES: TravelExperienceItem[] = [
  {
    id: 'dining',
    category: 'In-flight Dining',
    title: 'Haute Cuisine at 39,000 Feet',
    description:
      'Enjoy restaurant-grade courses plated to order on fine bone china, complemented by sommelier-selected Grand Cru vintages and artisanal patisserie.',
    details: [
      'Dine-on-demand flexibility in Business & First Class',
      'Locally sourced menus inspired by your destination city',
      'Curated tea atelier & single-origin espresso service',
    ],
    image: experienceDining,
  },
  {
    id: 'lounge',
    category: 'Lounge Experience',
    title: 'The Sovereign Sanctuary Lounges',
    description:
      'Retreat into tranquil marble and midnight-navy lounges featuring private dining rooms, shower suites, and panoramic tarmac views before boarding.',
    details: [
      'Flagship lounges in London, Dubai, New York & Paris',
      'Private quiet pods & spa shower suites',
      'Direct-to-gate boarding from First Class sanctuaries',
    ],
    image: experienceLounge,
  },
  {
    id: 'comfort',
    category: 'Cabin Comfort',
    title: 'Restorative Architecture',
    description:
      'Acoustic insulation, custom cashmere-blend bedding, and bespoke ambient lighting synchronize your body clock across time zones.',
    details: [
      'Humidified cabin air reduces long-haul fatigue',
      'Poltrona Frau Italian leather in Atelier Suites',
      'Dedicated sleep concierge on overnight routes',
    ],
    image: cabinFirst,
  },
  {
    id: 'entertainment',
    category: 'Entertainment',
    title: '4K OLED Cinema & Connectivity',
    description:
      'Immerse yourself in 2,500+ newly released films, live global news, spatial audio soundscapes, and complimentary high-speed messaging.',
    details: [
      'Up to 32-inch 4K OLED screens with zero glare',
      'Bluetooth pairing for personal audiophile headphones',
      'Low-latency Starlink gate-to-gate Wi-Fi options',
    ],
    image: cabinBusiness,
  },
  {
    id: 'hospitality',
    category: 'Premium Hospitality',
    title: 'Thoughtful Human Warmth',
    description:
      'Our cabin crew are trained at the ShadJohn Hospitality Academy in Geneva—delivering intuitive, unhurried care that anticipates every need.',
    details: [
      'Over 28 languages spoken across our international crew',
      'Tailored celebrations for milestones & honeymoons',
      'Door-to-door chauffeur & fast-track customs escorts',
    ],
    image: destParis,
  },
];

export const EXCLUSIVE_OFFERS: PromoOffer[] = [
  {
    id: 'dubai-winter',
    title: 'Winter Escape to Dubai',
    subtitle: 'Includes two nights complimentary Sovereign Lounge & chauffeur arrival transfer.',
    routeLabel: 'London (LHR) ↔ Dubai (DXB)',
    originCode: 'LHR',
    destinationCode: 'DXB',
    cabinClass: 'Business Class',
    sampleFareUsd: 2790,
    savingsLabel: 'Sample Offer · Save up to 20%',
    validUntil: 'Book by 31 Jan 2027',
    tag: 'Seasonal Privilege',
    image: destDubai,
  },
  {
    id: 'paris-atelier',
    title: 'Parisian Weekend Gastronomy',
    subtitle: 'Priority Euro-link departures with curated Champagne tasting and fast-track arrivals.',
    routeLabel: 'New York (JFK) ↔ Paris (CDG)',
    originCode: 'JFK',
    destinationCode: 'CDG',
    cabinClass: 'Premium Economy',
    sampleFareUsd: 1180,
    savingsLabel: 'Illustrative Return Fare',
    validUntil: 'Travel through Spring 2027',
    tag: 'Signature Package',
    image: destParis,
  },
  {
    id: 'london-transatlantic',
    title: 'Transatlantic Executive Pass',
    subtitle: 'Flexible date changes and double Sovereign Executive miles on London–New York flights.',
    routeLabel: 'London (LHR) ↔ New York (JFK)',
    originCode: 'LHR',
    destinationCode: 'JFK',
    cabinClass: 'First Class',
    sampleFareUsd: 4950,
    savingsLabel: 'Sample Suite Privilege',
    validUntil: 'Limited Preview Allocation',
    tag: 'Executive Club',
    image: destLondon,
  },
];
