import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Luggage, Sparkles, Utensils } from 'lucide-react';
import { CABIN_SPECS } from '../data/cabins';
import { useAirlineState } from '../hooks/useAirlineState';
import { Reveal } from '../components/MotionPrimitives';
import { LUXURY_EASE } from '../styles/motion';

export function CabinExperienceSection() {
  const [activeId, setActiveId] = useState(CABIN_SPECS[0].id);
  const activeCabin = CABIN_SPECS.find((c) => c.id === activeId) ?? CABIN_SPECS[0];
  const { lastSearch, setLastSearch } = useAirlineState();
  const navigate = useNavigate();

  const handleBookCabin = () => {
    setLastSearch({
      ...lastSearch,
      cabinClass: activeCabin.cabinClass,
    });
    navigate('/flights');
  };

  return (
    <section id="cabins" className="relative bg-[#071024] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
              Bespoke Interiors
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              The Cabin Experience
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Four thoughtfully proportioned cabins—from enclosed private Atelier Suites to ergonomically sculpted Horizon Economy seats.
            </p>
          </div>

          {/* Interactive Cabin Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {CABIN_SPECS.map((cabin) => {
              const selected = cabin.id === activeId;
              return (
                <button
                  key={cabin.id}
                  type="button"
                  onClick={() => setActiveId(cabin.id)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    selected
                      ? 'text-[#050C1B]'
                      : 'border border-white/15 bg-[#0A162E] text-slate-300 hover:border-[#D4AF37]/45 hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="cabin-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E5C975] to-[#D4AF37]"
                    />
                  )}
                  <span className="relative z-10">{cabin.cabinClass}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Cabin Presentation Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-[#0A162E] shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCabin.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Cabin Visual */}
              <div className="relative min-h-[280px] sm:min-h-[380px] lg:col-span-7 overflow-hidden">
                <img
                  src={activeCabin.image}
                  alt={`${activeCabin.cabinClass} — ${activeCabin.suiteName}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A162E] via-transparent to-[#050C1B]/30 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0A162E]" />

                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#050C1B]/80 px-3.5 py-1.5 text-xs font-semibold text-[#E5C975] backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeCabin.badge}
                </div>
              </div>

              {/* Cabin Details */}
              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
                    {activeCabin.cabinClass}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-semibold text-white">
                    {activeCabin.suiteName}
                  </h3>
                  <p className="mt-1 text-sm italic text-slate-300">
                    {activeCabin.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {activeCabin.description}
                  </p>

                  {/* Spec Grid */}
                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#050C1B]/65 p-4 text-xs">
                    <div>
                      <p className="text-slate-400">Seat Pitch</p>
                      <p className="mt-0.5 font-semibold text-white">{activeCabin.seatPitch}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Recline</p>
                      <p className="mt-0.5 font-semibold text-white">{activeCabin.recline}</p>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Luggage className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-slate-400">Baggage</p>
                        <p className="mt-0.5 font-semibold text-white">{activeCabin.baggage}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Utensils className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-slate-400">Dining</p>
                        <p className="mt-0.5 font-semibold text-white">{activeCabin.dining}</p>
                      </div>
                    </div>
                  </div>

                  {/* Amenities */}
                  <ul className="mt-5 space-y-2">
                    {activeCabin.amenities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={handleBookCabin}
                    className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold transition-all"
                  >
                    Search {activeCabin.cabinClass}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/experience#cabins')}
                    className="text-xs font-semibold uppercase tracking-wider text-slate-300 underline decoration-[#D4AF37]/50 underline-offset-4 hover:text-white"
                  >
                    Full Suite Specs
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
