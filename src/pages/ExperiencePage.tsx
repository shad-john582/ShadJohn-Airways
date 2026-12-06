import { CabinExperienceSection } from '../sections/CabinExperienceSection';
import { TravelExperienceSection } from '../sections/TravelExperienceSection';
import { Reveal } from '../components/MotionPrimitives';
import experienceDining from '../assets/images/experience-dining.jpg';

export function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#050C1B] pt-24">
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
                In-Flight &amp; Lounge Hospitality
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-6xl">
                The Art of Unhurried Travel
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Every ShadJohn Airways journey balances private architectural calm with attentive hospitality—whether you are enjoying a three-course dinner in Horizon Economy or reclining inside an enclosed Atelier Suite.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 shadow-2xl">
                <img
                  src={experienceDining}
                  alt="ShadJohn Airways fine dining service"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CabinExperienceSection />
      <div id="dining">
        <TravelExperienceSection />
      </div>
    </main>
  );
}
