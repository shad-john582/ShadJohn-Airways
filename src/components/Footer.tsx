import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAirlineState } from '../hooks/useAirlineState';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { setLegalModal } = useAirlineState();

  return (
    <footer className="relative border-t border-[#D4AF37]/20 bg-[#040914] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              ShadJohn Airways sets a refined benchmark for international aviation—combining serene widebody architecture, culinary craftsmanship, and attentive service across global hubs.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#0A162E] px-3.5 py-1.5 text-xs text-[#E5C975]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>IOSA Safety &amp; 5-Star Hospitality Standard</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: 'Instagram', abbr: 'IG' },
                { label: 'LinkedIn', abbr: 'IN' },
                { label: 'X / Twitter', abbr: 'X' },
                { label: 'YouTube', abbr: 'YT' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={`#${social.label.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  aria-label={`ShadJohn Airways on ${social.label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0A162E] text-[11px] font-semibold text-slate-300 transition hover:border-[#D4AF37]/60 hover:text-[#E5C975]"
                >
                  {social.abbr}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
                Plan &amp; Fly
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/flights" className="text-slate-400 transition hover:text-white">
                    Book a Flight
                  </Link>
                </li>
                <li>
                  <Link to="/manage-booking" className="text-slate-400 transition hover:text-white">
                    Manage Booking
                  </Link>
                </li>
                <li>
                  <Link to="/flight-status" className="text-slate-400 transition hover:text-white">
                    Flight Status
                  </Link>
                </li>
                <li>
                  <Link to="/destinations" className="text-slate-400 transition hover:text-white">
                    Destinations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
                ShadJohn World
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="text-slate-400 transition hover:text-white">
                    About ShadJohn Airways
                  </Link>
                </li>
                <li>
                  <Link to="/experience#cabins" className="text-slate-400 transition hover:text-white">
                    Cabin Classes
                  </Link>
                </li>
                <li>
                  <Link to="/experience#dining" className="text-slate-400 transition hover:text-white">
                    In-Flight Dining
                  </Link>
                </li>
                <li>
                  <Link to="/experience" className="text-slate-400 transition hover:text-white">
                    Sovereign Lounges
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
                Customer Support
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/manage-booking" className="text-slate-400 transition hover:text-white">
                    Baggage &amp; Allowances
                  </Link>
                </li>
                <li>
                  <Link to="/flight-status" className="text-slate-400 transition hover:text-white">
                    Airport Lounges &amp; Transfers
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="text-slate-400 transition hover:text-white text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="text-slate-400 transition hover:text-white text-left"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
              Global Concierge Desk
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="text-white font-medium">+44 (0) 20 7946 0820</p>
                  <p className="text-xs text-slate-500">24/7 Sovereign Concierge Line</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>concierge@shadjohnairways.example</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>Compass House, Heathrow Terminal 5, London · Dubai · New York</span>
              </div>
              <div className="flex items-center gap-2.5 pt-1 text-xs text-slate-400">
                <Globe className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Display Currency: USD ($) · English (Intl)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Simulation Notice */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} ShadJohn Airways. All rights reserved. Simulated airline showcase platform — sample fares &amp; demo bookings only.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition hover:text-slate-300"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition hover:text-slate-300"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
