import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { EXCLUSIVE_OFFERS } from '../data/experiences';
import { useAirlineState } from '../hooks/useAirlineState';
import { Reveal, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';
import type { PromoOffer } from '../types/airline';

export function ExclusiveOffersSection() {
  const navigate = useNavigate();
  const { lastSearch, setLastSearch } = useAirlineState();

  const handleSelectOffer = (offer: PromoOffer) => {
    setLastSearch({
      ...lastSearch,
      from: offer.originCode,
      to: offer.destinationCode,
      cabinClass: offer.cabinClass,
      tripType: 'round-trip',
    });
    navigate('/flights');
  };

  return (
    <section className="relative bg-[#050C1B] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
              Seasonal Privileges
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              Exclusive Offers &amp; Packages
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Curated seasonal fares and paired ground privileges. Displayed prices are illustrative sample return offers in USD.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EXCLUSIVE_OFFERS.map((offer) => (
            <StaggerCard key={offer.id}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0A162E] shadow-xl transition hover:border-[#D4AF37]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A162E] via-[#0A162E]/35 to-transparent" />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#050C1B]/80 px-3 py-1 text-[11px] font-semibold text-[#E5C975] backdrop-blur-md">
                    <Tag className="h-3 w-3" />
                    {offer.tag}
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <span className="rounded-full bg-[#163670]/90 px-3 py-1 text-[11px] font-semibold text-white">
                      {offer.cabinClass}
                    </span>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-slate-300">
                        Sample Fare
                      </p>
                      <p className="font-display text-2xl font-semibold text-[#E5C975]">
                        ${offer.sampleFareUsd.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono-code text-xs text-[#E5C975]">
                      {offer.routeLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                      {offer.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {offer.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>{offer.savingsLabel}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                        {offer.validUntil}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectOffer(offer)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#D4AF37]/40 bg-[#050C1B]/60 py-3 text-xs font-semibold uppercase tracking-wider text-[#E5C975] transition hover:bg-[#D4AF37] hover:text-[#050C1B]"
                    >
                      Preview This Offer
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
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
