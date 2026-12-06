import { getAirportByCode } from './airports';
import type {
  BookingRecord,
  CabinClass,
  FlightOffer,
  FlightSearchQuery,
  FlightStatusRecord,
} from '../types/airline';

const CABIN_MULTIPLIERS: Record<CabinClass, number> = {
  Economy: 1,
  'Premium Economy': 1.75,
  'Business Class': 3.45,
  'First Class': 6.2,
};

const CABIN_FARE_NAMES: Record<CabinClass, string[]> = {
  Economy: ['Horizon Saver', 'Horizon Flex'],
  'Premium Economy': ['Meridian Select', 'Meridian Flex'],
  'Business Class': ['Sovereign Classic', 'Sovereign Flex'],
  'First Class': ['Atelier Signature', 'Atelier Private'],
};

const CABIN_AMENITIES: Record<CabinClass, string[]> = {
  Economy: ['2x 23kg Checked Bags', 'Chef-Curated 3-Course Meal', '4K OLED Entertainment', 'Complimentary Wi-Fi Messaging'],
  'Premium Economy': ['2x 28kg Checked Bags', 'Priority Boarding', 'Elevated Bistro Dining', 'Noise-Cancelling Headphones'],
  'Business Class': ['2x 32kg Checked Bags', 'Direct Aisle Lie-Flat Suite', 'Sovereign Lounge Access', 'Dine-on-Demand & Vintage Cellar'],
  'First Class': ['3x 32kg Checked Bags', 'Chauffeur Airport Transfer', 'Private Flagship Suite', 'Caviar & Grand Cru Service'],
};

const AIRCRAFT_BY_DISTANCE = ['Airbus A350-1000', 'Boeing 787-9 Dreamliner', 'Airbus A380 Flagship'];

function hashRoute(from: string, to: string): number {
  const str = `${from}-${to}`;
  let total = 0;
  for (let i = 0; i < str.length; i++) {
    total += str.charCodeAt(i) * (i + 3);
  }
  return total;
}

export function generateMockFlights(query: FlightSearchQuery): FlightOffer[] {
  const origin = getAirportByCode(query.from);
  const destination = getAirportByCode(query.to);
  const seed = hashRoute(origin.code, destination.code);
  const multiplier = CABIN_MULTIPLIERS[query.cabinClass];
  const fareNames = CABIN_FARE_NAMES[query.cabinClass];
  const amenities = CABIN_AMENITIES[query.cabinClass];
  const baseEconomy = 540 + (seed % 420);

  const schedules = [
    {
      dep: '08:40',
      arr: '16:15',
      dur: '7h 35m',
      stops: 0,
      flightNo: `SJ ${102 + (seed % 70)}`,
      aircraft: AIRCRAFT_BY_DISTANCE[0],
      priceFactor: 1.08,
      seats: 4,
      fareIdx: 1,
    },
    {
      dep: '13:25',
      arr: '21:10',
      dur: '7h 45m',
      stops: 0,
      flightNo: `SJ ${204 + (seed % 80)}`,
      aircraft: AIRCRAFT_BY_DISTANCE[1],
      priceFactor: 1.0,
      seats: 7,
      fareIdx: 0,
    },
    {
      dep: '21:50',
      arr: '06:05+1',
      dur: '8h 15m',
      stops: 0,
      flightNo: `SJ ${408 + (seed % 90)}`,
      aircraft: AIRCRAFT_BY_DISTANCE[2],
      priceFactor: 1.14,
      seats: 2,
      fareIdx: 1,
    },
    {
      dep: '10:15',
      arr: '20:40',
      dur: '10h 25m',
      stops: 1,
      stopoverCity: origin.code === 'DXB' || destination.code === 'DXB' ? 'London (LHR)' : 'Dubai (DXB)',
      flightNo: `SJ ${518 + (seed % 60)}`,
      aircraft: AIRCRAFT_BY_DISTANCE[1],
      priceFactor: 0.86,
      seats: 9,
      fareIdx: 0,
    },
  ];

  return schedules.map((item, idx) => {
    const samplePrice = Math.round((baseEconomy * multiplier * item.priceFactor) / 10) * 10;
    return {
      id: `${origin.code}-${destination.code}-${idx}-${query.cabinClass}`,
      outbound: {
        flightNumber: item.flightNo,
        origin,
        destination,
        departureTime: item.dep,
        arrivalTime: item.arr,
        duration: item.dur,
        aircraft: item.aircraft,
        stops: item.stops,
        stopoverCity: item.stopoverCity,
        terminalDeparture: origin.hub ? 'Terminal 5' : 'Terminal 2',
        terminalArrival: destination.hub ? 'Terminal 3' : 'Terminal 1',
      },
      inbound:
        query.tripType === 'round-trip'
          ? {
              flightNumber: `SJ ${610 + idx * 17}`,
              origin: destination,
              destination: origin,
              departureTime: idx % 2 === 0 ? '11:30' : '19:45',
              arrivalTime: idx % 2 === 0 ? '19:05' : '04:10+1',
              duration: item.dur,
              aircraft: item.aircraft,
              stops: item.stops,
              stopoverCity: item.stopoverCity,
              terminalDeparture: destination.hub ? 'Terminal 3' : 'Terminal 1',
              terminalArrival: origin.hub ? 'Terminal 5' : 'Terminal 2',
            }
          : undefined,
      cabinClass: query.cabinClass,
      fareName: fareNames[item.fareIdx],
      pricePerPassengerUsd: samplePrice,
      seatsRemaining: item.seats,
      amenities,
      co2EstimateKg: 410 + idx * 35,
    };
  });
}

export const INITIAL_MOCK_BOOKINGS: BookingRecord[] = [
  {
    pnr: 'SJ-8492',
    status: 'Confirmed (Simulated)',
    createdAt: '2026-12-01',
    departureDate: '2026-12-22',
    returnDate: '2026-12-29',
    isSimulated: true,
    totalSampleUsd: 4280,
    passengers: [
      {
        fullName: 'Alexander Vance',
        email: 'a.vance@example.com',
        seatOutbound: '2A',
        seatInbound: '2A',
      },
    ],
    flight: {
      id: 'mock-sj-8492',
      cabinClass: 'Business Class',
      fareName: 'Sovereign Flex',
      pricePerPassengerUsd: 4280,
      seatsRemaining: 3,
      co2EstimateKg: 430,
      amenities: CABIN_AMENITIES['Business Class'],
      outbound: {
        flightNumber: 'SJ 101',
        origin: getAirportByCode('LHR'),
        destination: getAirportByCode('DXB'),
        departureTime: '20:45',
        arrivalTime: '07:35+1',
        duration: '6h 50m',
        aircraft: 'Airbus A350-1000',
        stops: 0,
        terminalDeparture: 'Terminal 5',
        terminalArrival: 'Terminal 3',
      },
      inbound: {
        flightNumber: 'SJ 102',
        origin: getAirportByCode('DXB'),
        destination: getAirportByCode('LHR'),
        departureTime: '09:15',
        arrivalTime: '13:10',
        duration: '7h 55m',
        aircraft: 'Airbus A350-1000',
        stops: 0,
        terminalDeparture: 'Terminal 3',
        terminalArrival: 'Terminal 5',
      },
    },
  },
  {
    pnr: 'SJ-3104',
    status: 'Checked In (Simulated)',
    createdAt: '2026-11-26',
    departureDate: '2026-12-10',
    isSimulated: true,
    totalSampleUsd: 7850,
    passengers: [
      {
        fullName: 'Claire Beaumont',
        email: 'claire.beaumont@example.com',
        seatOutbound: '1K',
      },
    ],
    flight: {
      id: 'mock-sj-3104',
      cabinClass: 'First Class',
      fareName: 'Atelier Signature',
      pricePerPassengerUsd: 7850,
      seatsRemaining: 1,
      co2EstimateKg: 490,
      amenities: CABIN_AMENITIES['First Class'],
      outbound: {
        flightNumber: 'SJ 204',
        origin: getAirportByCode('JFK'),
        destination: getAirportByCode('CDG'),
        departureTime: '18:30',
        arrivalTime: '07:45+1',
        duration: '7h 15m',
        aircraft: 'Boeing 787-9 Dreamliner',
        stops: 0,
        terminalDeparture: 'Terminal 4',
        terminalArrival: 'Terminal 2E',
      },
    },
  },
];

export const MOCK_FLIGHT_STATUSES: FlightStatusRecord[] = [
  {
    flightNumber: 'SJ101',
    route: 'London → Dubai',
    originCode: 'LHR',
    originCity: 'London',
    destinationCode: 'DXB',
    destinationCity: 'Dubai',
    scheduledDep: '20:45',
    estimatedDep: '20:45',
    scheduledArr: '07:35+1',
    estimatedArr: '07:20+1',
    status: 'In Flight',
    gate: 'B42',
    terminal: 'Terminal 5',
    aircraft: 'Airbus A350-1000',
    progressPercent: 64,
    altitudeFt: '39,000 ft',
  },
  {
    flightNumber: 'SJ204',
    route: 'New York → Paris',
    originCode: 'JFK',
    originCity: 'New York',
    destinationCode: 'CDG',
    destinationCity: 'Paris',
    scheduledDep: '18:30',
    estimatedDep: '18:30',
    scheduledArr: '07:45+1',
    estimatedArr: '07:45+1',
    status: 'Boarding',
    gate: 'A14',
    terminal: 'Terminal 4',
    aircraft: 'Boeing 787-9 Dreamliner',
    progressPercent: 8,
  },
  {
    flightNumber: 'SJ408',
    route: 'London → New York',
    originCode: 'LHR',
    originCity: 'London',
    destinationCode: 'JFK',
    destinationCity: 'New York',
    scheduledDep: '11:20',
    estimatedDep: '11:20',
    scheduledArr: '14:15',
    estimatedArr: '14:02',
    status: 'Landed',
    gate: 'A08',
    terminal: 'Terminal 5',
    aircraft: 'Airbus A380 Flagship',
    progressPercent: 100,
  },
  {
    flightNumber: 'SJ712',
    route: 'Doha → Cape Town',
    originCode: 'DOH',
    originCity: 'Doha',
    destinationCode: 'CPT',
    destinationCity: 'Cape Town',
    scheduledDep: '01:55',
    estimatedDep: '01:55',
    scheduledArr: '10:40',
    estimatedArr: '10:40',
    status: 'On Time',
    gate: 'C19',
    terminal: 'Concourse C',
    aircraft: 'Airbus A350-1000',
    progressPercent: 0,
  },
  {
    flightNumber: 'SJ890',
    route: 'Dubai → Tokyo',
    originCode: 'DXB',
    originCity: 'Dubai',
    destinationCode: 'HND',
    destinationCity: 'Tokyo',
    scheduledDep: '03:15',
    estimatedDep: '03:15',
    scheduledArr: '17:50',
    estimatedArr: '17:40',
    status: 'Scheduled',
    gate: 'B11',
    terminal: 'Terminal 3',
    aircraft: 'Boeing 787-9 Dreamliner',
    progressPercent: 0,
  },
];
