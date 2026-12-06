import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Plane } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { useAirlineState } from '../hooks/useAirlineState';
import { Reveal, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';
import type { Destination } from '../types/airline';

export function FeaturedDestinationsSection() {
  const navigate = useNavigate();
  const { lastSearch, setLastSearch } = useAirlineState();

  const handleExploreDestination = (dest: Destination) => {
    const origin = dest.airportCode === 'LHR' ? 'JFK' : 'LHR';
    setLastSearch({
      ...lastSearch,
      from: origin,
      to: dest.airportCode,
      tripType: 'round-trip',
    });
    navigate('/flights');
  };

  return (
    <section id="featured-destinations" className="relative bg-[#071024] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
              Global Network
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              Curated Destinations
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Fly direct to the world’s cultural and financial capitals. All displayed starting fares are illustrative sample Economy prices in USD.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/destinations')}
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#D4AF37]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C975] transition hover:bg-[#D4AF37]/10 md:self-auto"
          >
            View All Routes
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest) => (
            <StaggerCard key={dest.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => handleExploreDestination(dest)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0A162E] shadow-xl transition-colors duration-300 hover:border-[#D4AF37]/50"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={`${dest.city}, ${dest.country}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A162E] via-[#0A162E]/25 to-transparent" />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050C1B]/75 px-3 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
                    <Plane className="h-3 w-3 text-[#E5C975]" />
                    <span>{dest.airportCode}</span>
                  </div>

                  <div className="absolute right-4 top-4 rounded-full bg-[#050C1B]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E5C975] backdrop-blur-md">
                    {dest.region}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                        {dest.city}
                      </h3>
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                        {dest.country}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">
                        Sample From
                      </p>
                      <p className="font-display text-2xl font-semibold text-[#E5C975]">
                        ${dest.samplePriceUsd}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300 line-clamp-2">
                    {dest.tagline}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {dest.flightDurationFromLondon}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                      Search Flights
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
