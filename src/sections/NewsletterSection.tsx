import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [preference, setPreference] = useState<'First & Business' | 'Global Routes' | 'Seasonal Offers'>('Global Routes');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address to subscribe.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <section className="relative overflow-hidden bg-[#050C1B] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 bg-gradient-to-br from-[#0F2042] via-[#0A162E] to-[#050C1B] p-8 sm:p-12 shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D4AF37]/12 blur-3xl"
            />

            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#050C1B]/60 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
                  <Mail className="h-3.5 w-3.5" />
                  Private Dispatch
                </div>
                <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                  Receive Exclusive Route Releases &amp; Privileges
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Be the first to hear about new flagship routes, seasonal suite invitations, and Sovereign Executive Club events.
                </p>
              </div>

              <div className="lg:col-span-6">
                {subscribed ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl border border-emerald-400/30 bg-[#050C1B]/75 p-6 text-center"
                  >
                    <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                      You Are on the Dispatch List
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      Preview confirmation for <span className="text-[#E5C975]">{email}</span> ({preference}). No automated emails will be sent from this demo.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubscribed(false);
                        setEmail('');
                      }}
                      className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400 underline hover:text-white"
                    >
                      Update Preferences
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {(['Global Routes', 'First & Business', 'Seasonal Offers'] as const).map(
                        (tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setPreference(tag)}
                            className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                              preference === tag
                                ? 'bg-[#D4AF37] text-[#050C1B] font-semibold'
                                : 'border border-white/15 bg-[#050C1B]/50 text-slate-300 hover:border-white/30'
                            }`}
                          >
                            {tag}
                          </button>
                        )
                      )}
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError('');
                        }}
                        placeholder="Enter your email address"
                        aria-label="Email address for ShadJohn Airways newsletter"
                        className="flex-1 rounded-2xl border border-white/15 bg-[#050C1B]/80 px-4 py-3.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#D4AF37]"
                      />
                      <button
                        type="submit"
                        className="gold-gradient-btn inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold transition-all"
                      >
                        Subscribe
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-rose-400" role="alert">
                        {error}
                      </p>
                    )}

                    <p className="text-[11px] text-slate-400">
                      Simulated newsletter subscription preview. You may unsubscribe at any time.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
