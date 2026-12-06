import { AnimatePresence, motion } from 'framer-motion';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { useAirlineState } from '../hooks/useAirlineState';
import { LUXURY_EASE } from '../styles/motion';

export function LegalModal() {
  const { legalModal, setLegalModal } = useAirlineState();

  return (
    <AnimatePresence>
      {legalModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050C1B]/80 backdrop-blur-md p-4"
          onClick={() => setLegalModal(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-[#D4AF37]/25 bg-[#0A162E] p-6 sm:p-8 text-slate-200 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-[#D4AF37]/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#E5C975]">
                {legalModal === 'privacy' ? (
                  <ShieldCheck className="h-5 w-5" />
                ) : (
                  <FileText className="h-5 w-5" />
                )}
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
                  ShadJohn Airways Governance
                </p>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {legalModal === 'privacy' ? 'Privacy Policy & Data Protection' : 'Terms & Conditions of Carriage'}
                </h3>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300 max-h-[60vh] overflow-y-auto pr-1">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    ShadJohn Airways respects your privacy. Because this application is an interactive frontend demonstration platform, all booking lookups, Executive Club sign-ins, and newsletter subscriptions stay strictly within your current browser session and are not transmitted to external airline reservation servers or payment processors.
                  </p>
                  <p>
                    In a production environment, passenger data is encrypted end-to-end in compliance with international aviation standards (IATA NDC, GDPR, and PCI-DSS).
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All itineraries, schedules, aircraft assignments, and sample USD fares displayed across ShadJohn Airways are illustrative placeholders intended to demonstrate the booking experience.
                  </p>
                  <p>
                    Simulated booking references (such as <span className="font-mono-code text-[#E5C975]">SJ-8492</span>) do not represent live commercial flight tickets, and no monetary charges or real seat reservations are processed.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#050C1B] transition hover:bg-[#E5C975]"
              >
                Acknowledge
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
