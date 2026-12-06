import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TRAVEL_EXPERIENCES } from '../data/experiences';
import { Reveal } from '../components/MotionPrimitives';
import { LUXURY_EASE } from '../styles/motion';

export function TravelExperienceSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = TRAVEL_EXPERIENCES[selectedIdx];
  const navigate = useNavigate();

  return (
    <section id="travel-experience" className="relative bg-[#071024] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
              Signature Hospitality
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              Crafted Across Every Mile
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              From pre-flight sanctuaries to Michelin-inspired dining and cinema in the sky, every touchpoint reflects unhurried international poise.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/experience')}
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#D4AF37]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C975] transition hover:bg-[#D4AF37]/10 lg:self-auto"
          >
            Explore Full Experience
            <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Category Selector Rail */}
          <div className="space-y-2.5 lg:col-span-4">
            {TRAVEL_EXPERIENCES.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`group relative w-full rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-[#D4AF37]/60 bg-[#0A162E] shadow-lg'
                      : 'border-white/10 bg-[#0A162E]/40 hover:border-white/25 hover:bg-[#0A162E]/75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                        active ? 'text-[#E5C975]' : 'text-slate-400'
                      }`}
                    >
                      0{idx + 1} · {item.category}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        active ? 'translate-x-0 text-[#E5C975]' : '-translate-x-1 text-slate-500 group-hover:translate-x-0'
                      }`}
                    />
                  </div>
                  <p className="mt-1.5 font-display text-xl font-semibold text-white">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Showcase Detail Stage */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A162E] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={current.image}
                      alt={current.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A162E] via-[#0A162E]/20 to-transparent" />
                    <div className="absolute bottom-5 left-6">
                      <span className="rounded-full border border-[#D4AF37]/40 bg-[#050C1B]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C975] backdrop-blur-md">
                        {current.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 sm:p-8">
                    <h3 className="font-display text-3xl font-semibold text-white">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {current.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                      {current.details.map((detail) => (
                        <div key={detail} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                          <span className="leading-relaxed">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
