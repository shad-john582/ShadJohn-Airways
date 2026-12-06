import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Award, ArrowRight, Sparkles } from 'lucide-react';
import { useAirlineState } from '../hooks/useAirlineState';
import { BrandLogo } from './BrandLogo';
import { SimulationBanner } from './SimulationBanner';
import { LUXURY_EASE } from '../styles/motion';

export function SignInModal() {
  const { signInOpen, setSignInOpen, signInDemo } = useAirlineState();
  const [email, setEmail] = useState('alex.vance@example.com');
  const [name, setName] = useState('Alexander Vance');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    signInDemo(email.trim(), name.trim());
  };

  return (
    <AnimatePresence>
      {signInOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050C1B]/85 backdrop-blur-md p-4"
          onClick={() => setSignInOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0A162E] p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSignInOpen(false)}
              aria-label="Close sign in dialog"
              className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-[#D4AF37]/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <BrandLogo compact />

            <div className="mt-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C975]">
                <Award className="h-3.5 w-3.5" />
                Sovereign Executive Club
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white">
                Welcome Aboard
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                Sign in to preview Sovereign Platinum benefits, saved routes, and priority seat access.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="signin-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Member Name
                </label>
                <input
                  id="signin-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="member@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#D4AF37]"
                />
              </div>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <button
                type="submit"
                className="gold-gradient-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all"
              >
                Continue as Demo Member
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-5">
              <SimulationBanner
                compact
                message="Simulated Sign-In: No external credentials or passwords are verified or stored."
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Instant access to 184,250 preview Executive Miles</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
