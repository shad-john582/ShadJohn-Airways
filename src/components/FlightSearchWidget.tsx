import { useState, useRef, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  Calendar,
  ChevronDown,
  MapPin,
  Minus,
  Plus,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AIRPORTS } from '../data/airports';
import { useAirlineState } from '../hooks/useAirlineState';
import type { CabinClass, MultiCityLeg, PassengerCounts, TripType } from '../types/airline';
import { LUXURY_EASE } from '../styles/motion';

const CABIN_OPTIONS: CabinClass[] = [
  'Economy',
  'Premium Economy',
  'Business Class',
  'First Class',
];

const TRIP_TABS: { id: TripType; label: string }[] = [
  { id: 'round-trip', label: 'Round Trip' },
  { id: 'one-way', label: 'One Way' },
  { id: 'multi-city', label: 'Multi-City' },
];

interface FlightSearchWidgetProps {
  compact?: boolean;
  onSearchComplete?: () => void;
}

export function FlightSearchWidget({ compact = false, onSearchComplete }: FlightSearchWidgetProps) {
  const { lastSearch, setLastSearch } = useAirlineState();
  const navigate = useNavigate();

  const [tripType, setTripType] = useState<TripType>(lastSearch.tripType);
  const [from, setFrom] = useState(lastSearch.from);
  const [to, setTo] = useState(lastSearch.to);
  const [departureDate, setDepartureDate] = useState(lastSearch.departureDate);
  const [returnDate, setReturnDate] = useState(lastSearch.returnDate);
  const [cabinClass, setCabinClass] = useState<CabinClass>(lastSearch.cabinClass);
  const [passengers, setPassengers] = useState<PassengerCounts>(lastSearch.passengers);
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>(
    lastSearch.multiCityLegs ?? [
      { id: 'leg-1', from: 'LHR', to: 'DXB', date: '2026-12-20' },
      { id: 'leg-2', from: 'DXB', to: 'JFK', date: '2026-12-27' },
    ]
  );

  const [paxOpen, setPaxOpen] = useState(false);
  const [error, setError] = useState('');
  const paxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOutside = (e: MouseEvent) => {
      if (paxRef.current && !paxRef.current.contains(e.target as Node)) {
        setPaxOpen(false);
      }
    };
    document.addEventListener('mousedown', closeOutside);
    return () => document.removeEventListener('mousedown', closeOutside);
  }, []);

  const totalPassengers = passengers.adults + passengers.children + passengers.infants;

  const updatePax = (key: keyof PassengerCounts, delta: number) => {
    setPassengers((prev) => {
      const nextVal = prev[key] + delta;
      if (key === 'adults') {
        const clampedAdults = Math.max(1, Math.min(8, nextVal));
        return {
          ...prev,
          adults: clampedAdults,
          infants: Math.min(prev.infants, clampedAdults),
        };
      }
      if (key === 'children') {
        return { ...prev, children: Math.max(0, Math.min(6, nextVal)) };
      }
      return { ...prev, infants: Math.max(0, Math.min(prev.adults, nextVal)) };
    });
  };

  const swapAirports = () => {
    setFrom(to);
    setTo(from);
    setError('');
  };

  const addLeg = () => {
    if (multiCityLegs.length >= 4) return;
    const prevLeg = multiCityLegs[multiCityLegs.length - 1];
    setMultiCityLegs([
      ...multiCityLegs,
      {
        id: `leg-${Date.now()}`,
        from: prevLeg?.to ?? 'DXB',
        to: prevLeg?.to === 'CDG' ? 'LHR' : 'CDG',
        date: '2027-01-03',
      },
    ]);
  };

  const removeLeg = (id: string) => {
    if (multiCityLegs.length <= 2) return;
    setMultiCityLegs((prev) => prev.filter((l) => l.id !== id));
  };

  const updateLeg = (id: string, field: keyof MultiCityLeg, value: string) => {
    setMultiCityLegs((prev) =>
      prev.map((l) => (l.id === id ? { ...l, [field]: value } : l))
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (tripType === 'multi-city') {
      const invalidLeg = multiCityLegs.find((l) => l.from === l.to || !l.date);
      if (invalidLeg) {
        setError('Each multi-city leg requires distinct origin & destination airports and a valid date.');
        return;
      }
      setLastSearch({
        tripType,
        from: multiCityLegs[0].from,
        to: multiCityLegs[0].to,
        departureDate: multiCityLegs[0].date,
        returnDate: multiCityLegs[multiCityLegs.length - 1].date,
        passengers,
        cabinClass,
        multiCityLegs,
      });
    } else {
      if (from === to) {
        setError('Departure and arrival airports must be different.');
        return;
      }
      if (!departureDate) {
        setError('Please select a departure date.');
        return;
      }
      if (tripType === 'round-trip' && (!returnDate || returnDate < departureDate)) {
        setError('Return date must be on or after your departure date.');
        return;
      }
      setLastSearch({
        tripType,
        from,
        to,
        departureDate,
        returnDate,
        passengers,
        cabinClass,
      });
    }

    if (onSearchComplete) {
      onSearchComplete();
    } else {
      navigate('/flights');
    }
  };

  return (
    <div
      id="booking-engine"
      className={`relative rounded-3xl border border-[#D4AF37]/30 bg-[#0A162E]/88 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl ${
        compact ? 'p-4 sm:p-6' : 'p-5 sm:p-7 lg:p-8'
      }`}
    >
      {/* Subtle Top Highlight Hairline */}
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C975]/60 to-transparent" />

      <form onSubmit={handleSubmit} noValidate>
        {/* Top Row: Trip Type Tabs + Simulated Tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
          <div className="inline-flex rounded-full bg-[#050C1B]/80 p-1 border border-white/10">
            {TRIP_TABS.map((tab) => {
              const active = tripType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setTripType(tab.id);
                    setError('');
                  }}
                  className={`relative rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors ${
                    active ? 'text-[#050C1B]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="booking-trip-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E5C975] to-[#D4AF37]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Flexible Fares · Illustrative Preview Engine</span>
          </div>
        </div>

        {/* Form Fields */}
        <AnimatePresence mode="wait">
          {tripType !== 'multi-city' ? (
            <motion.div
              key="standard-trip"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-12 lg:items-end"
            >
              {/* From */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="search-from"
                  className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]"
                >
                  <MapPin className="h-3 w-3" /> From
                </label>
                <div className="relative">
                  <select
                    id="search-from"
                    value={from}
                    onChange={(e) => {
                      setFrom(e.target.value);
                      setError('');
                    }}
                    className="w-full appearance-none rounded-2xl border border-white/15 bg-[#050C1B]/80 px-4 py-3.5 pr-9 text-sm font-medium text-white outline-none transition focus:border-[#D4AF37]"
                  >
                    {AIRPORTS.map((airport) => (
                      <option key={airport.code} value={airport.code} className="bg-[#0A162E] text-white">
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Swap Button + To */}
              <div className="relative lg:col-span-3">
                <button
                  type="button"
                  onClick={swapAirports}
                  aria-label="Swap departure and arrival airports"
                  className="hidden lg:flex absolute -left-5 top-[34px] z-10 h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#0F2042] text-[#E5C975] shadow-md transition hover:scale-110 hover:bg-[#D4AF37] hover:text-[#050C1B]"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                </button>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="search-to"
                    className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]"
                  >
                    <MapPin className="h-3 w-3" /> To
                  </label>
                  <button
                    type="button"
                    onClick={swapAirports}
                    className="lg:hidden inline-flex items-center gap-1 text-[11px] text-[#E5C975]"
                  >
                    <ArrowLeftRight className="h-3 w-3" /> Swap
                  </button>
                </div>
                <div className="relative">
                  <select
                    id="search-to"
                    value={to}
                    onChange={(e) => {
                      setTo(e.target.value);
                      setError('');
                    }}
                    className="w-full appearance-none rounded-2xl border border-white/15 bg-[#050C1B]/80 px-4 py-3.5 pr-9 text-sm font-medium text-white outline-none transition focus:border-[#D4AF37]"
                  >
                    {AIRPORTS.map((airport) => (
                      <option key={airport.code} value={airport.code} className="bg-[#0A162E] text-white">
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Departure Date */}
              <div className={tripType === 'round-trip' ? 'lg:col-span-2' : 'lg:col-span-3'}>
                <label
                  htmlFor="search-dep-date"
                  className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]"
                >
                  <Calendar className="h-3 w-3" /> Departure
                </label>
                <input
                  id="search-dep-date"
                  type="date"
                  value={departureDate}
                  min="2026-12-06"
                  onChange={(e) => {
                    setDepartureDate(e.target.value);
                    if (returnDate && e.target.value > returnDate) {
                      setReturnDate(e.target.value);
                    }
                    setError('');
                  }}
                  className="w-full rounded-2xl border border-white/15 bg-[#050C1B]/80 px-3.5 py-3.5 text-sm text-white outline-none transition focus:border-[#D4AF37] [color-scheme:dark]"
                />
              </div>

              {/* Return Date */}
              {tripType === 'round-trip' && (
                <div className="lg:col-span-2">
                  <label
                    htmlFor="search-ret-date"
                    className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]"
                  >
                    <Calendar className="h-3 w-3" /> Return
                  </label>
                  <input
                    id="search-ret-date"
                    type="date"
                    value={returnDate}
                    min={departureDate || '2026-12-06'}
                    onChange={(e) => {
                      setReturnDate(e.target.value);
                      setError('');
                    }}
                    className="w-full rounded-2xl border border-white/15 bg-[#050C1B]/80 px-3.5 py-3.5 text-sm text-white outline-none transition focus:border-[#D4AF37] [color-scheme:dark]"
                  />
                </div>
              )}

              {/* Passengers & Cabin */}
              <div
                ref={paxRef}
                className={`relative ${tripType === 'round-trip' ? 'lg:col-span-2' : 'lg:col-span-3'}`}
              >
                <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]">
                  <Users className="h-3 w-3" /> Guests &amp; Cabin
                </span>
                <button
                  type="button"
                  onClick={() => setPaxOpen((o) => !o)}
                  aria-expanded={paxOpen}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#050C1B]/80 px-3.5 py-3.5 text-left text-sm text-white transition hover:border-[#D4AF37]/50"
                >
                  <span className="truncate">
                    {totalPassengers} {totalPassengers === 1 ? 'Guest' : 'Guests'} · {cabinClass.replace(' Class', '')}
                  </span>
                  <ChevronDown
                    className={`ml-2 h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      paxOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {paxOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: LUXURY_EASE }}
                      className="absolute right-0 top-full z-30 mt-2 w-80 rounded-2xl border border-[#D4AF37]/30 bg-[#0A162E] p-4 shadow-2xl"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C975]">
                        Passengers
                      </p>
                      <div className="mt-3 space-y-3">
                        {[
                          { key: 'adults' as const, label: 'Adults', sub: '12+ years' },
                          { key: 'children' as const, label: 'Children', sub: '2–11 years' },
                          { key: 'infants' as const, label: 'Infants', sub: 'Under 2 years' },
                        ].map((row) => (
                          <div key={row.key} className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-white">{row.label}</p>
                              <p className="text-[11px] text-slate-400">{row.sub}</p>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => updatePax(row.key, -1)}
                                aria-label={`Decrease ${row.label}`}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#050C1B] text-slate-200 transition hover:border-[#D4AF37]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center text-sm font-semibold text-white">
                                {passengers[row.key]}
                              </span>
                              <button
                                type="button"
                                onClick={() => updatePax(row.key, 1)}
                                aria-label={`Increase ${row.label}`}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#050C1B] text-slate-200 transition hover:border-[#D4AF37]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 border-t border-white/10 pt-3.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C975]">
                          Cabin Class
                        </p>
                        <div className="mt-2.5 grid grid-cols-2 gap-2">
                          {CABIN_OPTIONS.map((cls) => (
                            <button
                              key={cls}
                              type="button"
                              onClick={() => setCabinClass(cls)}
                              className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition ${
                                cabinClass === cls
                                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C975]'
                                  : 'border-white/10 bg-[#050C1B]/60 text-slate-300 hover:border-white/25'
                              }`}
                            >
                              {cls}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPaxOpen(false)}
                        className="mt-4 w-full rounded-xl bg-white/10 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                      >
                        Done
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="multi-city-trip"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="mt-5 space-y-3"
            >
              {multiCityLegs.map((leg, index) => (
                <div
                  key={leg.id}
                  className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#050C1B]/55 p-3.5 sm:grid-cols-12 sm:items-end"
                >
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]">
                      Flight {index + 1} · From
                    </label>
                    <select
                      value={leg.from}
                      onChange={(e) => updateLeg(leg.id, 'from', e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A162E] px-3 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                    >
                      {AIRPORTS.map((a) => (
                        <option key={a.code} value={a.code}>
                          {a.city} ({a.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]">
                      To
                    </label>
                    <select
                      value={leg.to}
                      onChange={(e) => updateLeg(leg.id, 'to', e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A162E] px-3 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                    >
                      {AIRPORTS.map((a) => (
                        <option key={a.code} value={a.code}>
                          {a.city} ({a.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C975]">
                      Date
                    </label>
                    <input
                      type="date"
                      value={leg.date}
                      min="2026-12-06"
                      onChange={(e) => updateLeg(leg.id, 'date', e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A162E] px-3 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37] [color-scheme:dark]"
                    />
                  </div>

                  <div className="sm:col-span-1 flex justify-end">
                    {multiCityLegs.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeLeg(leg.id)}
                        aria-label={`Remove flight ${index + 1}`}
                        className="rounded-xl border border-white/10 p-2.5 text-slate-400 hover:border-rose-400/50 hover:text-rose-300"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {multiCityLegs.length < 4 ? (
                  <button
                    type="button"
                    onClick={addLeg}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 px-4 py-2 text-xs font-semibold text-[#E5C975] transition hover:bg-[#D4AF37]/10"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Another Flight
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">Maximum 4 multi-city segments</span>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  {CABIN_OPTIONS.map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setCabinClass(cls)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        cabinClass === cls
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C975]'
                          : 'border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Action Row */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Cabin:</span>
            <div className="flex flex-wrap gap-1.5">
              {CABIN_OPTIONS.map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setCabinClass(cls)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    cabinClass === cls
                      ? 'bg-[#163670] text-[#E5C975] border border-[#D4AF37]/45'
                      : 'bg-white/5 text-slate-300 border border-transparent hover:border-white/15'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="gold-gradient-btn inline-flex items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-sm font-bold tracking-wide transition-all sm:w-auto w-full"
          >
            <Search className="h-4 w-4" />
            Search Flights
          </motion.button>
        </div>

        {error && (
          <p className="mt-3 text-xs font-medium text-rose-400" role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
