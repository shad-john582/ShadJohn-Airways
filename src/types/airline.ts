export type CabinClass = 'Economy' | 'Premium Economy' | 'Business Class' | 'First Class';

export type TripType = 'round-trip' | 'one-way' | 'multi-city';

export type DestinationRegion = 'Europe' | 'Middle East' | 'North America' | 'Africa' | 'Asia';

export interface Airport {
  code: string;
  city: string;
  country: string;
  name: string;
  region: DestinationRegion;
  timezone: string;
  hub?: boolean;
}

export interface PassengerCounts {
  adults: number;
  children: number;
  infants: number;
}

export interface MultiCityLeg {
  id: string;
  from: string;
  to: string;
  date: string;
}

export interface FlightSearchQuery {
  tripType: TripType;
  from: string;
  to: string;
  departureDate: string;
  returnDate: string;
  passengers: PassengerCounts;
  cabinClass: CabinClass;
  multiCityLegs?: MultiCityLeg[];
}

export interface Destination {
  id: string;
  city: string;
  country: string;
  airportCode: string;
  airportName: string;
  region: DestinationRegion;
  tagline: string;
  description: string;
  samplePriceUsd: number;
  flightDurationFromLondon: string;
  frequency: string;
  aircraft: string;
  bestSeason: string;
  image: string;
  featured: boolean;
  highlights: string[];
}

export interface CabinSpec {
  id: string;
  cabinClass: CabinClass;
  suiteName: string;
  subtitle: string;
  description: string;
  seatPitch: string;
  seatWidth: string;
  recline: string;
  baggage: string;
  loungeAccess: string;
  dining: string;
  amenities: string[];
  priceMultiplier: number;
  image: string;
  badge: string;
}

export interface ExperiencePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  metricLabel: string;
  iconName: 'armchair' | 'sparkles' | 'compass' | 'utensils' | 'shield';
}

export interface TravelExperienceItem {
  id: string;
  category: 'In-flight Dining' | 'Cabin Comfort' | 'Entertainment' | 'Lounge Experience' | 'Premium Hospitality';
  title: string;
  description: string;
  details: string[];
  image: string;
}

export interface PromoOffer {
  id: string;
  title: string;
  subtitle: string;
  routeLabel: string;
  destinationCode: string;
  originCode: string;
  cabinClass: CabinClass;
  sampleFareUsd: number;
  savingsLabel: string;
  validUntil: string;
  tag: string;
  image: string;
}

export interface FlightSegment {
  flightNumber: string;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  aircraft: string;
  stops: number;
  stopoverCity?: string;
  terminalDeparture: string;
  terminalArrival: string;
}

export interface FlightOffer {
  id: string;
  outbound: FlightSegment;
  inbound?: FlightSegment;
  cabinClass: CabinClass;
  fareName: string;
  pricePerPassengerUsd: number;
  seatsRemaining: number;
  amenities: string[];
  co2EstimateKg: number;
}

export interface BookingPassenger {
  fullName: string;
  email: string;
  seatOutbound: string;
  seatInbound?: string;
}

export interface BookingRecord {
  pnr: string;
  status: 'Confirmed (Simulated)' | 'Checked In (Simulated)' | 'Schedule Preview';
  createdAt: string;
  flight: FlightOffer;
  departureDate: string;
  returnDate?: string;
  passengers: BookingPassenger[];
  totalSampleUsd: number;
  isSimulated: true;
}

export interface FlightStatusRecord {
  flightNumber: string;
  route: string;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  scheduledDep: string;
  estimatedDep: string;
  scheduledArr: string;
  estimatedArr: string;
  status: 'On Time' | 'Boarding' | 'In Flight' | 'Landed' | 'Scheduled';
  gate: string;
  terminal: string;
  aircraft: string;
  progressPercent: number;
  altitudeFt?: string;
}

export interface DemoUser {
  name: string;
  email: string;
  tier: 'Sovereign Platinum' | 'Royal Gold' | 'Executive Silver';
  miles: number;
  membershipId: string;
}
