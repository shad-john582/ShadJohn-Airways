import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, MapPin, Plane } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { useAirlineState } from '../hooks/useAirlineState';
import { Reveal } from '../components/MotionPrimitives';
import type { DestinationRegion } from '../types/airline';

const REGIONS: ('All' | DestinationRegion)[] = [
  'All',
  'Europe',
  'Middle East',
  'North America',
  'Africa',
];

export function DestinationsPage() {
  const [region, setRegion] = useState<'All' | DestinationRegion>('All');
  const navigate = useNavigate();
  const { lastSearch, setLastSearch } = useAirlineState();

  const visible =
    region === 'All' ? DESTINATIONS : DESTINATIONS.filter((d) => d.region === region);

  const handleBookRoute = (code: string) => {
    const from = code === 'LHR' ? 'JFK' : 'LHR';
    setLastSearch({
      ...lastSearch,
      from,
      to: code,
      tripType: 'round-trip',
    });
    navigate('/flights');
  };

  return (
    <main className="min-h-screen bg-[#050C1B] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
            Global Route Network
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-6xl">
            Extraordinary Destinations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Direct widebody connections linking London, Dubai, Paris, New York, Doha, and Cape Town. Displayed fares are sample starting Economy prices in USD.
          </p>
        </Reveal>

        {/* Region Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {REGIONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setRegion(item)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                region === item
                  ? 'bg-[#D4AF37] text-[#050C1B]'
                  : 'border border-white/15 bg-[#0A162E] text-slate-300 hover:border-[#D4AF37]/45'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visible.map((dest) => (
            <motion.article
              key={dest.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A162E] shadow-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.city}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A162E] via-[#0A162E]/25 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C975]">
                      {dest.country}
                    </p>
                    <h2 className="font-display text-3xl font-semibold text-white">
                      {dest.city}
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-slate-300">
                      Sample From
                    </p>
                    <p className="font-display text-2xl font-semibold text-[#E5C975]">
                      ${dest.samplePriceUsd}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-slate-300">
                  {dest.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#050C1B]/60 p-4 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{dest.airportName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{dest.flightDurationFromLondon}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Plane className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{dest.aircraft}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Best: {dest.bestSeason}</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {dest.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-3 py-1 text-[11px] text-[#E5C975]"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleBookRoute(dest.airportCode)}
                  className="gold-gradient-btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold"
                >
                  Search Flights to {dest.city}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
