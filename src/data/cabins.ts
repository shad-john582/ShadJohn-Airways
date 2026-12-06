import cabinFirst from '../assets/images/cabin-first.jpg';
import cabinBusiness from '../assets/images/cabin-business.jpg';
import cabinPremium from '../assets/images/cabin-premium-economy.jpg';
import cabinEconomy from '../assets/images/cabin-economy.jpg';
import type { CabinSpec } from '../types/airline';

export const CABIN_SPECS: CabinSpec[] = [
  {
    id: 'first',
    cabinClass: 'First Class',
    suiteName: 'The Atelier Private Suite',
    subtitle: 'Sanctuary Above the Clouds',
    description:
      'Enclosed floor-to-ceiling suites sculpted in hand-stitched midnight leather and brushed champagne brass. Designed for uncompromising privacy, tailored dining, and uninterrupted rest.',
    seatPitch: '84" Private Suite',
    seatWidth: '30" Poltrona Frau Leather',
    recline: '180° Full-Flat Bed + Ottoman',
    baggage: '3 × 32 kg + Chauffeur Transfer',
    loungeAccess: 'Private Atelier Sanctuary & Spa',
    dining: 'Caviar Service, Grand Cru & On-Demand Tasting',
    amenities: [
      'Full-height acoustic sliding privacy doors',
      '32" 4K OLED cinema display & Bang & Olufsen audio',
      'Turndown service with organic silk sleepwear',
      'Complimentary door-to-airport luxury chauffeur',
    ],
    priceMultiplier: 6.2,
    image: cabinFirst,
    badge: 'Flagship Signature',
  },
  {
    id: 'business',
    cabinClass: 'Business Class',
    suiteName: 'The Sovereign Suite',
    subtitle: 'Executive Calm & Direct Aisle Freedom',
    description:
      'Every Sovereign Suite offers direct aisle access, acoustic privacy wings, and an effortless transition from productive sky office to an indulgent 79-inch flat bed.',
    seatPitch: '79" Lie-Flat Bed',
    seatWidth: '23.5" Sculpted Wool & Leather',
    recline: '180° Fully Flat Bed',
    baggage: '2 × 32 kg + Priority Fast-Track',
    loungeAccess: 'ShadJohn Sovereign Lounges Worldwide',
    dining: 'Multi-Course Dine-on-Demand & Espresso Bar',
    amenities: [
      '1-2-1 reverse herringbone direct-aisle configuration',
      '18.5" 4K touchscreen with dual-device Bluetooth',
      'Curated luxury amenity kit & merino throw',
      'High-speed Starlink streaming Wi-Fi included',
    ],
    priceMultiplier: 3.45,
    image: cabinBusiness,
    badge: 'Most Requested',
  },
  {
    id: 'premium-economy',
    cabinClass: 'Premium Economy',
    suiteName: 'The Meridian Cabin',
    subtitle: 'Elevated Space & Quiet Refinement',
    description:
      'An intimate boutique cabin offering generous legroom, articulated calf rests, porcelain bistro service, and dedicated priority check-in.',
    seatPitch: '40" Generous Pitch',
    seatWidth: '19.5" Ergonomic Leather',
    recline: '8" Deep Cradle Recline',
    baggage: '2 × 28 kg + Priority Boarding',
    loungeAccess: 'Discounted Sovereign Lounge Pass',
    dining: 'Porcelain Bistro Service & Fine Wines',
    amenities: [
      'Dedicated intimate cabin behind Business Class',
      '13.3" 4K display with active noise-cancelling headphones',
      'Adjustable leather headrest & footrest',
      'AC & USB-C 65W fast charging at every seat',
    ],
    priceMultiplier: 1.75,
    image: cabinPremium,
    badge: 'Refined Value',
  },
  {
    id: 'economy',
    cabinClass: 'Economy',
    suiteName: 'The Horizon Cabin',
    subtitle: 'Modern Comfort Without Compromise',
    description:
      'Thoughtfully engineered cushioning, whisper-quiet cabin acoustics, warm international hospitality, and chef-inspired seasonal dining on every flight.',
    seatPitch: '32–34" Legroom',
    seatWidth: '18" Tailored Woven Seat',
    recline: '6" Ergonomic Recline',
    baggage: 'Up to 2 × 23 kg Included',
    loungeAccess: 'Optional Lounge Upgrade Available',
    dining: 'Chef-Curated 3-Course Dining & Beverages',
    amenities: [
      '4-way adjustable hammock headrest',
      '13" 4K HD screen with 2,500+ curated titles',
      'Complimentary unlimited text messaging Wi-Fi',
      'Circadian ambient LED cabin lighting',
    ],
    priceMultiplier: 1,
    image: cabinEconomy,
    badge: 'Signature Standard',
  },
];
