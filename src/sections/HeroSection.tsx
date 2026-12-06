import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Compass, Plane, ShieldCheck, Sparkles } from 'lucide-react';
import heroAircraft from '../assets/images/hero-aircraft.jpg';
import { FlightSearchWidget } from '../components/FlightSearchWidget';
import { LUXURY_EASE } from '../styles/motion';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking-engine');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      navigate('/flights');
    }
  };

  const scrollToDestinations = () => {
    const el = document.getElementById('featured-destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/destinations');
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#050C1B] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Parallax Cinematic Aircraft Layer */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        initial={prefersReduced ? false : { opacity: 0, scale: 1.09 }}
        animate={{ opacity: 1, scale: 1.03 }}
        transition={{ duration: 1.4, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={heroAircraft}
          alt="ShadJohn Airways flagship widebody aircraft parked at an illuminated international glass terminal at twilight"
          className="h-full w-full object-cover object-[62%_48%] sm:object-center"
        />
        {/* Sophisticated Multi-Layer Overlays for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050C1B]/95 via-[#050C1B]/68 to-[#050C1B]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050C1B] via-[#050C1B]/25 to-[#050C1B]/65" />
      </motion.div>

      {/* Subtle Animated Champagne Horizon Light Sweep */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.18, 0.34, 0.18],
            x: ['-6%', '6%', '-6%'],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,rgba(30,70,140,0.14)_45%,transparent_72%)] blur-3xl"
        />
      )}

      {/* Main Hero Foreground Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Editorial Headline & CTAs */}
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#0A162E]/75 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E5C975]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5C975]">
                International Flagship Carrier
              </span>
            </motion.div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.28, ease: LUXURY_EASE }}
                className="block"
              >
                Beyond Destinations.
              </motion.span>
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: LUXURY_EASE }}
                className="block gold-gradient-text italic font-medium"
              >
                Beyond Expectations.
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.56, ease: LUXURY_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/95 sm:text-lg"
            >
              Experience a new standard of air travel with ShadJohn Airways. Discover extraordinary destinations, exceptional comfort and seamless journeys.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.7, ease: LUXURY_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToBooking}
                className="gold-gradient-btn inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-all"
              >
                Book Your Flight
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToDestinations}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0A162E]/65 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:bg-[#0F2042]/80"
              >
                <Compass className="h-4 w-4 text-[#E5C975]" />
                Explore Destinations
              </motion.button>
            </motion.div>
          </div>

          {/* Floating Luxury Telemetry Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: LUXURY_EASE }}
            className="hidden lg:block lg:col-span-4"
          >
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-navy rounded-2xl p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C975]">
                    Flagship Dispatch Preview
                  </span>
                </div>
                <span className="font-mono-code text-xs text-slate-300">SJ 101</span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-2xl font-semibold text-white">LHR</p>
                  <p className="text-xs text-slate-400">London Heathrow</p>
                </div>
                <div className="flex flex-col items-center px-3">
                  <Plane className="h-4 w-4 text-[#D4AF37]" />
                  <div className="mt-1 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
                  <span className="mt-1 font-mono-code text-[10px] text-slate-400">6h 50m</span>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-semibold text-white">DXB</p>
                  <p className="text-xs text-slate-400">Dubai Intl</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#050C1B]/70 px-3.5 py-2.5 text-xs">
                <span className="text-slate-300">Airbus A350-1000</span>
                <span className="inline-flex items-center gap-1 text-[#E5C975] font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Atelier Suite Ready
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Integrated Flight Search & Booking Interface */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: LUXURY_EASE }}
          className="mt-12 sm:mt-16"
        >
          <FlightSearchWidget />
        </motion.div>
      </motion.div>
    </section>
  );
}
