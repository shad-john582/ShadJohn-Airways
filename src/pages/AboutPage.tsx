import { useNavigate } from 'react-router-dom';
import { ArrowRight, Award, Globe, ShieldCheck, Sparkles } from 'lucide-react';
import heroAircraft from '../assets/images/hero-aircraft.jpg';
import { Reveal, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';

const FLEET = [
  {
    model: 'Airbus A350-1000',
    role: 'Ultra-Long-Haul Flagship',
    range: '16,100 km',
    cabins: 'Atelier First · Sovereign Business · Meridian · Horizon',
    highlight: '50% quieter cabin footprint with circadian twilight LEDs',
  },
  {
    model: 'Boeing 787-9 Dreamliner',
    role: 'Transatlantic & Middle East Precision',
    range: '14,140 km',
    cabins: 'Sovereign Business · Meridian · Horizon',
    highlight: '6,000 ft equivalent cabin altitude and dimmable panoramic windows',
  },
  {
    model: 'Airbus A380 Flagship',
    role: 'High-Capacity Trunk Sanctuary',
    range: '15,200 km',
    cabins: 'Atelier First · Sovereign Business · Onboard Lounge',
    highlight: 'Upper-deck private cocktail lounge and spa shower suites',
  },
];

export function AboutPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-[#050C1B] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
            Our Heritage &amp; Standards
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-6xl">
            About ShadJohn Airways
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Founded with a singular ambition—to restore grace, calm, and personal attentiveness to international aviation—ShadJohn Airways connects leading financial and cultural capitals through London Heathrow, Dubai International, and New York JFK.
          </p>
        </Reveal>

        {/* Hero Feature Card */}
        <Reveal delay={0.12} className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0A162E] shadow-2xl">
            <img
              src={heroAircraft}
              alt="ShadJohn Airways flagship aircraft"
              className="aspect-[21/9] w-full object-cover"
            />
            <div className="grid grid-cols-2 gap-6 border-t border-white/10 bg-[#0A162E] p-7 sm:grid-cols-4">
              {[
                { label: 'Global Gateways', value: '48+' },
                { label: 'Next-Gen Aircraft', value: '64' },
                { label: 'On-Time Performance', value: '94.8%' },
                { label: 'Hospitality Rating', value: '5-Star' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold text-[#E5C975] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Core Pillars */}
        <StaggerGrid className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'International Safety Excellence',
              body: 'Every aircraft is maintained to exceed EASA, FAA, and IOSA benchmarks with continuous predictive diagnostics.',
            },
            {
              icon: Award,
              title: 'Swiss-Trained Hospitality',
              body: 'Our cabin ambassadors graduate from bespoke hospitality ateliers, ensuring intuitive service without intrusion.',
            },
            {
              icon: Globe,
              title: 'Responsible Aviation',
              body: 'A young twin-engine widebody fleet paired with Sustainable Aviation Fuel (SAF) corridors cuts fuel burn per seat by 25%.',
            },
          ].map((item) => (
            <StaggerCard key={item.title}>
              <div className="h-full rounded-3xl border border-white/10 bg-[#0A162E] p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#163670]/60 text-[#E5C975]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.body}</p>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>

        {/* Fleet Overview */}
        <Reveal className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E5C975]">
                Next-Generation Fleet
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                Engineered for Quiet Endurance
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/flights')}
              className="gold-gradient-btn inline-flex items-center gap-2 self-start rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider"
            >
              Book a Flight
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {FLEET.map((plane) => (
              <div
                key={plane.model}
                className="rounded-3xl border border-white/10 bg-[#0A162E] p-7"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5C975]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {plane.role}
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  {plane.model}
                </h3>
                <p className="mt-2 font-mono-code text-xs text-slate-400">
                  Max Range: {plane.range}
                </p>
                <p className="mt-3 text-xs font-medium text-slate-200">{plane.cabins}</p>
                <p className="mt-4 border-t border-white/10 pt-4 text-sm text-slate-300">
                  {plane.highlight}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
