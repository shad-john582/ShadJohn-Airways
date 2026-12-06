import { useState, type ReactNode } from 'react';
import { INITIAL_MOCK_BOOKINGS } from '../data/mockFlights';
import { AirlineContext, type AirlineContextValue } from './useAirlineState';
import type { BookingRecord, DemoUser, FlightSearchQuery } from '../types/airline';

const DEFAULT_SEARCH: FlightSearchQuery = {
  tripType: 'round-trip',
  from: 'LHR',
  to: 'DXB',
  departureDate: '2026-12-20',
  returnDate: '2026-12-28',
  passengers: { adults: 1, children: 0, infants: 0 },
  cabinClass: 'Business Class',
};

export function AirlineProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_MOCK_BOOKINGS);
  const [lastSearch, setLastSearch] = useState<FlightSearchQuery>(DEFAULT_SEARCH);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const signInDemo = (email: string, name?: string) => {
    const cleanName = name?.trim() || email.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = cleanName
      .split(' ')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    setUser({
      name: formattedName || 'Sovereign Member',
      email,
      tier: 'Sovereign Platinum',
      miles: 184250,
      membershipId: 'SJ-EXEC-904812',
    });
    setSignInOpen(false);
  };

  const signOut = () => {
    setUser(null);
  };

  const addSimulatedBooking: AirlineContextValue['addSimulatedBooking'] = ({
    flight,
    departureDate,
    returnDate,
    passengers,
    leadName,
    leadEmail,
  }) => {
    const totalCount = passengers.adults + passengers.children;
    const infantFee = passengers.infants * Math.round(flight.pricePerPassengerUsd * 0.15);
    const totalSampleUsd = flight.pricePerPassengerUsd * totalCount + infantFee;
    const pnrNumber = Math.floor(1000 + Math.random() * 8999);
    const pnr = `SJ-${pnrNumber}`;

    const passengerList = Array.from({ length: Math.max(1, totalCount) }, (_, idx) => ({
      fullName: idx === 0 ? leadName : `${leadName} (Guest ${idx + 1})`,
      email: leadEmail,
      seatOutbound:
        flight.cabinClass === 'First Class'
          ? `1${String.fromCharCode(65 + idx)}`
          : `4${String.fromCharCode(65 + idx)}`,
      seatInbound: flight.inbound
        ? flight.cabinClass === 'First Class'
          ? `1${String.fromCharCode(65 + idx)}`
          : `4${String.fromCharCode(65 + idx)}`
        : undefined,
    }));

    const newRecord: BookingRecord = {
      pnr,
      status: 'Confirmed (Simulated)',
      createdAt: new Date().toISOString().slice(0, 10),
      flight,
      departureDate,
      returnDate,
      passengers: passengerList,
      totalSampleUsd,
      isSimulated: true,
    };

    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const updateBookingSeat = (pnr: string, seatOutbound: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.pnr === pnr && b.passengers.length > 0
          ? {
              ...b,
              passengers: [{ ...b.passengers[0], seatOutbound }, ...b.passengers.slice(1)],
            }
          : b
      )
    );
  };

  return (
    <AirlineContext.Provider
      value={{
        user,
        signInOpen,
        setSignInOpen,
        signInDemo,
        signOut,
        bookings,
        addSimulatedBooking,
        updateBookingSeat,
        lastSearch,
        setLastSearch,
        legalModal,
        setLegalModal,
      }}
    >
      {children}
    </AirlineContext.Provider>
  );
}
