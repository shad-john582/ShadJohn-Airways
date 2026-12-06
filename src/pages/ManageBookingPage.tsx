import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Armchair, Briefcase, Check, Plane, QrCode, Search } from 'lucide-react';
import { SimulationBanner } from '../components/SimulationBanner';
import { useAirlineState } from '../hooks/useAirlineState';
import { Reveal } from '../components/MotionPrimitives';
import type { BookingRecord } from '../types/airline';

const SEAT_OPTIONS = ['1A', '1K', '2A', '2D', '2K', '3A', '3K', '4A'];

export function ManageBookingPage() {
  const { bookings, updateBookingSeat } = useAirlineState();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramPnr = searchParams.get('pnr');
  const defaultPnr = paramPnr ?? bookings[0]?.pnr ?? 'SJ-8492';

  const [pnrInput, setPnrInput] = useState(defaultPnr);
  const [selectedPnr, setSelectedPnr] = useState(defaultPnr);
  const [lookupError, setLookupError] = useState('');
  const [seatSaved, setSeatSaved] = useState(false);

  const activeBooking: BookingRecord | null =
    bookings.find((b) => b.pnr.toUpperCase() === selectedPnr.toUpperCase()) ??
    bookings[0] ??
    null;

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = pnrInput.trim().toUpperCase();
    const found = bookings.find((b) => b.pnr.toUpperCase() === cleaned);
    if (!found) {
      setLookupError(`No simulated booking found for "${cleaned}". Try SJ-8492 or SJ-3104.`);
      return;
    }
    setLookupError('');
    setSelectedPnr(found.pnr);
    setSearchParams({ pnr: found.pnr });
  };

  const handleSelectSeat = (seat: string) => {
    if (!activeBooking) return;
    updateBookingSeat(activeBooking.pnr, seat);
    setSeatSaved(true);
    setTimeout(() => setSeatSaved(false), 2200);
  };

  return (
    <main className="min-h-screen bg-[#050C1B] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
            Reservation Concierge
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-5xl">
            Manage Booking
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Retrieve a simulated reservation to inspect your itinerary, adjust seat preferences, or view your preview boarding pass.
          </p>
        </Reveal>

        <div className="mt-6">
          <SimulationBanner compact />
        </div>

        {/* Lookup Bar */}
        <form
          onSubmit={handleLookup}
          className="mt-6 rounded-3xl border border-[#D4AF37]/25 bg-[#0A162E] p-6 shadow-xl"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Briefcase className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C975]" />
              <input
                type="text"
                value={pnrInput}
                onChange={(e) => {
                  setPnrInput(e.target.value);
                  setLookupError('');
                }}
                placeholder="Enter Booking Reference (e.g. SJ-8492)"
                className="w-full rounded-2xl border border-white/15 bg-[#050C1B] py-3.5 pl-11 pr-4 font-mono-code text-sm uppercase text-white outline-none focus:border-[#D4AF37]"
              />
            </div>
            <button
              type="submit"
              className="gold-gradient-btn inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold"
            >
              <Search className="h-4 w-4" />
              Retrieve Booking
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>Available sample references:</span>
            {bookings.map((b) => (
              <button
                key={b.pnr}
                type="button"
                onClick={() => {
                  setPnrInput(b.pnr);
                  setSelectedPnr(b.pnr);
                  setSearchParams({ pnr: b.pnr });
                  setLookupError('');
                }}
                className={`rounded-full border px-3 py-1 font-mono-code transition ${
                  activeBooking?.pnr === b.pnr
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C975]'
                    : 'border-white/15 text-slate-300 hover:border-white/30'
                }`}
              >
                {b.pnr}
              </button>
            ))}
          </div>

          {lookupError && <p className="mt-3 text-xs text-rose-400">{lookupError}</p>}
        </form>

        {/* Active Booking Workspace */}
        {activeBooking && (
          <motion.div
            key={activeBooking.pnr}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Itinerary & Seat Selection */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-[#0A162E] p-6 sm:p-8 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C975]">
                      {activeBooking.status}
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-semibold text-white">
                      PNR <span className="font-mono-code">{activeBooking.pnr}</span>
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#D4AF37]/35 bg-[#163670]/60 px-4 py-1.5 text-xs font-semibold text-[#E5C975]">
                    {activeBooking.flight.cabinClass}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="font-display text-3xl font-semibold text-white">
                      {activeBooking.flight.outbound.origin.code}
                    </p>
                    <p className="text-xs text-slate-400">
                      {activeBooking.flight.outbound.origin.city} · {activeBooking.departureDate}
                    </p>
                    <p className="mt-1 font-mono-code text-sm text-[#E5C975]">
                      {activeBooking.flight.outbound.departureTime}
                    </p>
                  </div>

                  <div className="flex flex-col items-center px-4">
                    <span className="font-mono-code text-xs text-slate-300">
                      {activeBooking.flight.outbound.flightNumber}
                    </span>
                    <div className="my-2 flex items-center gap-2">
                      <span className="h-px w-14 bg-[#D4AF37]/40" />
                      <Plane className="h-4 w-4 text-[#E5C975]" />
                      <span className="h-px w-14 bg-[#D4AF37]/40" />
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {activeBooking.flight.outbound.duration}
                    </span>
                  </div>

                  <div className="text-right">
                    <p className="font-display text-3xl font-semibold text-white">
                      {activeBooking.flight.outbound.destination.code}
                    </p>
                    <p className="text-xs text-slate-400">
                      {activeBooking.flight.outbound.destination.city}
                    </p>
                    <p className="mt-1 font-mono-code text-sm text-[#E5C975]">
                      {activeBooking.flight.outbound.arrivalTime}
                    </p>
                  </div>
                </div>

                {/* Seat Selector */}
                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Armchair className="h-4 w-4 text-[#E5C975]" />
                      <h3 className="text-sm font-semibold text-white">
                        Outbound Seat Selection (Preview)
                      </h3>
                    </div>
                    {seatSaved && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                        <Check className="h-3.5 w-3.5" /> Seat Updated
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-2.5">
                    {SEAT_OPTIONS.map((seat) => {
                      const active = activeBooking.passengers[0]?.seatOutbound === seat;
                      return (
                        <button
                          key={seat}
                          type="button"
                          onClick={() => handleSelectSeat(seat)}
                          className={`rounded-xl border py-2.5 font-mono-code text-xs font-semibold transition ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#050C1B]'
                              : 'border-white/15 bg-[#050C1B]/70 text-slate-300 hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {seat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Digital Boarding Pass */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-b from-[#0F2042] to-[#081228] p-6 sm:p-7 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E5C975]">
                      ShadJohn Airways · Digital Pass Preview
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-white">
                      {activeBooking.passengers[0]?.fullName}
                    </p>
                  </div>
                  <QrCode className="h-10 w-10 text-[#E5C975]" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-slate-400">Flight</p>
                    <p className="mt-0.5 font-mono-code text-base font-semibold text-white">
                      {activeBooking.flight.outbound.flightNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Seat</p>
                    <p className="mt-0.5 font-mono-code text-base font-semibold text-[#E5C975]">
                      {activeBooking.passengers[0]?.seatOutbound}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Terminal</p>
                    <p className="mt-0.5 font-semibold text-white">
                      {activeBooking.flight.outbound.terminalDeparture}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Aircraft</p>
                    <p className="mt-0.5 font-semibold text-white">
                      {activeBooking.flight.outbound.aircraft}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-dashed border-[#D4AF37]/40 bg-[#050C1B]/65 p-4 text-center text-xs text-slate-300">
                  Simulated Boarding Pass · Not valid for airport security screening
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
