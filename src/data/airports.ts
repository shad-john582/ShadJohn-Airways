import type { Airport } from '../types/airline';

export const AIRPORTS: Airport[] = [
  {
    code: 'LHR',
    city: 'London',
    country: 'United Kingdom',
    name: 'London Heathrow Airport',
    region: 'Europe',
    timezone: 'GMT',
    hub: true,
  },
  {
    code: 'DXB',
    city: 'Dubai',
    country: 'United Arab Emirates',
    name: 'Dubai International Airport',
    region: 'Middle East',
    timezone: 'GST',
    hub: true,
  },
  {
    code: 'JFK',
    city: 'New York',
    country: 'United States',
    name: 'John F. Kennedy International',
    region: 'North America',
    timezone: 'EST',
    hub: true,
  },
  {
    code: 'CDG',
    city: 'Paris',
    country: 'France',
    name: 'Paris Charles de Gaulle',
    region: 'Europe',
    timezone: 'CET',
  },
  {
    code: 'DOH',
    city: 'Doha',
    country: 'Qatar',
    name: 'Hamad International Airport',
    region: 'Middle East',
    timezone: 'AST',
  },
  {
    code: 'CPT',
    city: 'Cape Town',
    country: 'South Africa',
    name: 'Cape Town International Airport',
    region: 'Africa',
    timezone: 'SAST',
  },
  {
    code: 'HND',
    city: 'Tokyo',
    country: 'Japan',
    name: 'Tokyo Haneda Airport',
    region: 'Asia',
    timezone: 'JST',
  },
  {
    code: 'SIN',
    city: 'Singapore',
    country: 'Singapore',
    name: 'Singapore Changi Airport',
    region: 'Asia',
    timezone: 'SGT',
  },
  {
    code: 'ZRH',
    city: 'Zurich',
    country: 'Switzerland',
    name: 'Zurich Airport',
    region: 'Europe',
    timezone: 'CET',
  },
  {
    code: 'LOS',
    city: 'Lagos',
    country: 'Nigeria',
    name: 'Murtala Muhammed International',
    region: 'Africa',
    timezone: 'WAT',
  },
  {
    code: 'GVA',
    city: 'Geneva',
    country: 'Switzerland',
    name: 'Geneva International Airport',
    region: 'Europe',
    timezone: 'CET',
  },
  {
    code: 'MXP',
    city: 'Milan',
    country: 'Italy',
    name: 'Milan Malpensa Airport',
    region: 'Europe',
    timezone: 'CET',
  },
];

export function getAirportByCode(code: string): Airport {
  return (
    AIRPORTS.find((a) => a.code === code) ?? {
      code,
      city: code,
      country: 'International',
      name: `${code} International Airport`,
      region: 'Europe',
      timezone: 'UTC',
    }
  );
}
