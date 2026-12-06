import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Filter,
  Plane,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { FlightSearchWidget } from '../components/FlightSearchWidget';
import { SimulationBanner } from '../components/SimulationBanner';
import { generateMockFlights } from '../data/mockFlights';
import { getAirportByCode } from '../data/airports';
import { useAirlineState } from '../hooks/useAirlineState';
import { Reveal } from '../components/MotionPrimitives';
import { LUXURY_EASE } from '../styles/motion';
import type { BookingRecord, FlightOffer } from '../types/airline';

export function FlightResultsPage() {
  const { lastSearch, addSimulatedBooking, user } = useAirlineState();
  const [sortBy, setSortBy] = useState<'price' | 'departure'>('price');
  const [nonStopOnly, setNonStopOnly] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<FlightOffer | null>(null);
  const [leadName, setLeadName] = useState(user?.name ?? 'Alexander Vance');
  const [leadEmail, setLeadEmail] = useState(user?.email ?? 'alex.vance@example.com');
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const originAirport = getAirportByCode(lastSearch.from);
  const destAirport = getAirportByCode(lastSearch.to);

  const offers = useMemo(() => {
    const raw = generateMockFlights(lastSearch);
    const filtered = nonStopOnly ? raw.filter((f) => f.outbound.stops === 0) : raw;
    return [...filtered].sort((a, b) =>
      sortBy === 'price'
        ? a.pricePerPassengerUsd - b.pricePerPassengerUsd
        : a.outbound.departureTime.localeCompare(b.outbound.departureTime)
    );
  }, [lastSearch, sortBy, nonStopOnly]);

  const paxCount = lastSearch.passengers.adults + lastSearch.passengers.children;

  const handleConfirmPreview = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedFlight) return;
    if (!leadName.trim() || !leadEmail.includes('@')) {
      setFormError('Please enter a passenger name and valid email for the simulated itinerary.');
      return;
    }
    setFormError('');
    const record = addSimulatedBooking({
      flight: selectedFlight,
      departureDate: lastSearch.departureDate,
      returnDate: lastSearch.tripType === 'round-trip' ? lastSearch.returnDate : undefined,
      passengers: lastSearch.passengers,
      leadName: leadName.trim(),
      leadEmail: leadEmail.trim(),
    });
    setConfirmedBooking(record);
    setSelectedFlight(null);
  };

  return (
    <main className="min-h-screen bg-[#050C1B] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
            Flight Search &amp; Schedule Preview
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-5xl">
            {originAirport.city} ({originAirport.code}) to {destAirport.city} ({destAirport.code})
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            {lastSearch.tripType === 'round-trip'
              ? `Round Trip · ${lastSearch.departureDate} to ${lastSearch.returnDate}`
              : lastSearch.tripType === 'one-way'
              ? `One Way · ${lastSearch.departureDate}`
              : `Multi-City (${lastSearch.multiCityLegs?.length ?? 2} segments)`}{' '}
            · {lastSearch.cabinClass} · {paxCount} {paxCount === 1 ? 'Passenger' : 'Passengers'}
          </p>
        </Reveal>

        <div className="mt-6">
          <SimulationBanner />
        </div>

        {/* Editable Search Bar */}
        <div className="mt-6">
          <FlightSearchWidget compact onSearchComplete={() => setConfirmedBooking(null)} />
        </div>

        {/* Simulated Confirmation Card if just generated */}
        <AnimatePresence>
          {confirmedBooking && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-8 rounded-3xl border border-emerald-400/35 bg-[#0A162E] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                      Simulated Reservation Preview Generated
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-semibold text-white">
                      Booking Reference:{' '}
                      <span className="font-mono-code text-[#E5C975]">{confirmedBooking.pnr}</span>
                    </h2>
                    <p className="mt-1 text-sm text-slate-300">
                      {confirmedBooking.flight.outbound.origin.city} →{' '}
                      {confirmedBooking.flight.outbound.destination.city} ·{' '}
                      {confirmedBooking.flight.cabinClass} · Sample Total:{' '}
                      <span className="font-semibold text-white">
                        ${confirmedBooking.totalSampleUsd.toLocaleString()}
                      </span>{' '}
                      (Preview only — no payment processed)
                    </p>
                  </div>
                </div>

                <Link
                  to={`/manage-booking?pnr=${confirmedBooking.pnr}`}
                  className="gold-gradient-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider"
                >
                  Open in Manage Booking
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters & Sorting */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5C975]">
              <Filter className="h-3.5 w-3.5" />
              {offers.length} Sample Flights Found
            </span>
            <button
              type="button"
              onClick={() => setNonStopOnly((v) => !v)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                nonStopOnly
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C975]'
                  : 'border-white/15 text-slate-300 hover:border-white/30'
              }`}
            >
              Non-Stop Only
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Sort by:</span>
            {(['price', 'departure'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSortBy(mode)}
                className={`rounded-full px-3.5 py-1.5 font-semibold transition ${
                  sortBy === mode
                    ? 'bg-[#163670] text-[#E5C975] border border-[#D4AF37]/40'
                    : 'bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                {mode === 'price' ? 'Lowest Sample Fare' : 'Earliest Departure'}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div className="mt-6 space-y-4">
          {offers.map((offer, idx) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
              className="rounded-3xl border border-white/10 bg-[#0A162E] p-6 transition hover:border-[#D4AF37]/45 shadow-xl"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                {/* Schedule Details */}
                <div className="space-y-5 lg:col-span-8">
                  {/* Outbound */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#163670]/70 px-3 py-1 font-mono-code text-xs font-semibold text-[#E5C975]">
                        {offer.outbound.flightNumber}
                      </span>
                      <span className="text-xs text-slate-400">{offer.outbound.aircraft}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-300">
                      {offer.outbound.stops === 0
                        ? 'Non-stop'
                        : `1 Stop · ${offer.outbound.stopoverCity}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 items-center gap-4">
                    <div>
                      <p className="font-mono-code text-2xl font-semibold text-white">
                        {offer.outbound.departureTime}
                      </p>
                      <p className="text-xs font-medium text-slate-300">
                        {offer.outbound.origin.city} ({offer.outbound.origin.code})
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {offer.outbound.terminalDeparture}
                      </p>
                    </div>

                    <div className="flex flex-col items-center text-center">
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="h-3 w-3 text-[#D4AF37]" />
                        {offer.outbound.duration}
                      </span>
                      <div className="my-2 flex w-full items-center gap-2">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-[#D4AF37]/50" />
                        <Plane className="h-4 w-4 text-[#E5C975]" />
                        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/50 to-[#D4AF37]/50" />
                      </div>
                      <span className="text-[11px] text-[#E5C975]">{offer.fareName}</span>
                    </div>

                    <div className="text-right">
                      <p className="font-mono-code text-2xl font-semibold text-white">
                        {offer.outbound.arrivalTime}
                      </p>
                      <p className="text-xs font-medium text-slate-300">
                        {offer.outbound.destination.city} ({offer.outbound.destination.code})
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {offer.outbound.terminalArrival}
                      </p>
                    </div>
                  </div>

                  {/* Inbound if Round Trip */}
                  {offer.inbound && (
                    <div className="border-t border-white/10 pt-4">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>
                          Return · <span className="font-mono-code text-slate-200">{offer.inbound.flightNumber}</span> · {offer.inbound.aircraft}
                        </span>
                        <span>
                          {offer.inbound.departureTime} ({offer.inbound.origin.code}) →{' '}
                          {offer.inbound.arrivalTime} ({offer.inbound.destination.code})
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Included Amenities */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {offer.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#050C1B]/60 px-3 py-1 text-[11px] text-slate-300"
                      >
                        <Check className="h-3 w-3 text-[#D4AF37]" />
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price & Select Action */}
                <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Sample Fare per Guest · {offer.cabinClass}
                    </p>
                    <p className="mt-1 font-display text-4xl font-semibold text-[#E5C975]">
                      ${offer.pricePerPassengerUsd.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {offer.seatsRemaining} sample seats remaining at this tier
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedFlight(offer)}
                    className="gold-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all"
                  >
                    Select &amp; Preview Itinerary
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Simulated Booking Preview Drawer/Modal */}
      <AnimatePresence>
        {selectedFlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050C1B]/85 backdrop-blur-md p-4"
            onClick={() => setSelectedFlight(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border border-[#D4AF37]/30 bg-[#0A162E] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedFlight(null)}
                aria-label="Close itinerary preview"
                className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]">
                <Sparkles className="h-3.5 w-3.5" />
                Itinerary &amp; Booking Preview
              </div>

              <h2 className="mt-3 font-display text-3xl font-semibold text-white">
                {selectedFlight.outbound.origin.city} → {selectedFlight.outbound.destination.city}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {selectedFlight.outbound.flightNumber} · {selectedFlight.cabinClass} ({selectedFlight.fareName})
              </p>

              <div className="mt-4 rounded-2xl border border-amber-400/25 bg-amber-400/10 p-3.5 text-xs text-amber-100 flex items-start gap-2.5">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" />
                <span>
                  This is a simulated booking preview. Submitting creates a local session reference for testing Manage Booking—no payment is collected and no real ticket is issued.
                </span>
              </div>

              <form onSubmit={handleConfirmPreview} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Lead Passenger Name
                  </label>
                  <input
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B] px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B] px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {formError && <p className="text-xs text-rose-400">{formError}</p>}

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#050C1B]/70 px-4 py-3.5">
                  <span className="text-xs uppercase tracking-wider text-slate-400">
                    Sample Total ({paxCount} {paxCount === 1 ? 'Guest' : 'Guests'})
                  </span>
                  <span className="font-display text-2xl font-semibold text-[#E5C975]">
                    ${(selectedFlight.pricePerPassengerUsd * paxCount).toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  className="gold-gradient-btn flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold"
                >
                  Generate Simulated Booking Reference
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
