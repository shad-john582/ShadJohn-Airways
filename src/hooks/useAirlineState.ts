import { createContext, useContext } from 'react';
import type {
  BookingRecord,
  DemoUser,
  FlightOffer,
  FlightSearchQuery,
  PassengerCounts,
} from '../types/airline';

export interface AirlineContextValue {
  user: DemoUser | null;
  signInOpen: boolean;
  setSignInOpen: (open: boolean) => void;
  signInDemo: (email: string, name?: string) => void;
  signOut: () => void;
  bookings: BookingRecord[];
  addSimulatedBooking: (params: {
    flight: FlightOffer;
    departureDate: string;
    returnDate?: string;
    passengers: PassengerCounts;
    leadName: string;
    leadEmail: string;
  }) => BookingRecord;
  updateBookingSeat: (pnr: string, seatOutbound: string) => void;
  lastSearch: FlightSearchQuery;
  setLastSearch: (q: FlightSearchQuery) => void;
  legalModal: 'privacy' | 'terms' | null;
  setLegalModal: (modal: 'privacy' | 'terms' | null) => void;
}

export const AirlineContext = createContext<AirlineContextValue | null>(null);

export function useAirlineState() {
  const ctx = useContext(AirlineContext);
  if (!ctx) {
    throw new Error('useAirlineState must be used inside AirlineProvider');
  }
  return ctx;
}
