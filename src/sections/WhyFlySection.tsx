import { Armchair, Compass, ShieldCheck, Sparkles, Utensils } from 'lucide-react';
import { WHY_FLY_PILLARS } from '../data/experiences';
import { Reveal, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';
import type { ExperiencePillar } from '../types/airline';

function PillarIcon({ name }: { name: ExperiencePillar['iconName'] }) {
  switch (name) {
    case 'armchair':
      return <Armchair className="h-5 w-5 text-[#E5C975]" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5 text-[#E5C975]" />;
    case 'compass':
      return <Compass className="h-5 w-5 text-[#E5C975]" />;
    case 'utensils':
      return <Utensils className="h-5 w-5 text-[#E5C975]" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-[#E5C975]" />;
  }
}

export function WhyFlySection() {
  return (
    <section className="relative overflow-hidden bg-[#050C1B] py-24 sm:py-28">
      {/* Subtle royal-blue ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#163670]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
            The ShadJohn Standard
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            Why Fly With ShadJohn Airways?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Every detail—from cabin acoustics and culinary artistry to 24-hour concierge care—is engineered to transform long-haul transit into serene personal time.
          </p>
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WHY_FLY_PILLARS.map((pillar, idx) => (
            <StaggerCard
              key={pillar.id}
              className={idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <div className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-[#0A162E] to-[#071024] p-7 transition-all duration-300 hover:border-[#D4AF37]/45 hover:shadow-[0_20px_50px_-20px_rgba(212,175,55,0.2)]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#163670]/45">
                      <PillarIcon name={pillar.iconName} />
                    </div>
                    <div className="text-right">
                      <p className="font-display text-2xl font-semibold text-[#E5C975]">
                        {pillar.metric}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                        {pillar.metricLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-[#D4AF37]/40 via-white/10 to-transparent" />
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
