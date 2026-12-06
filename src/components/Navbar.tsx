import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Plane,
  Briefcase,
  Activity,
  Sparkles,
  Utensils,
  Armchair,
  UserCheck,
  LogOut,
  ArrowRight,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAirlineState } from '../hooks/useAirlineState';
import { LUXURY_EASE } from '../styles/motion';

type DropdownKey = 'book' | 'experience' | null;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, setSignInOpen, signOut } = useAirlineState();
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleBookNow = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
    if (location.pathname === '/') {
      const el = document.getElementById('booking-engine');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    navigate('/flights');
  };

  const isBookActive =
    location.pathname.startsWith('/flights') ||
    location.pathname.startsWith('/manage-booking') ||
    location.pathname.startsWith('/flight-status');

  const isExperienceActive = location.pathname.startsWith('/experience');

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050C1B]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.65)] py-3'
          : 'bg-gradient-to-b from-[#050C1B]/85 via-[#050C1B]/45 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity (Home) */}
        <Link to="/" aria-label="ShadJohn Airways Home" className="shrink-0">
          <BrandLogo />
        </Link>

        {/* Center Navigation — Grouped 5-Item Architecture */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                isActive ? 'text-[#E5C975]' : 'text-slate-200 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                Home
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                  />
                )}
              </>
            )}
          </NavLink>

          {/* Book Dropdown: Book a Flight, Manage Booking, Flight Status */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('book')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'book' ? null : 'book')}
              aria-expanded={openDropdown === 'book'}
              className={`relative flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                isBookActive || openDropdown === 'book'
                  ? 'text-[#E5C975]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Book
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  openDropdown === 'book' ? 'rotate-180' : ''
                }`}
              />
              {isBookActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                />
              )}
            </button>

            <AnimatePresence>
              {openDropdown === 'book' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: LUXURY_EASE }}
                  className="absolute left-0 top-full pt-2.5 w-80"
                >
                  <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0A162E]/95 p-2.5 shadow-2xl backdrop-blur-2xl">
                    <Link
                      to="/flights"
                      onClick={closeMenus}
                      className="group flex items-start gap-3.5 rounded-xl p-3 transition hover:bg-white/5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#163670]/60 text-[#E5C975] border border-[#D4AF37]/20">
                        <Plane className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                          Book a Flight
                        </p>
                        <p className="text-xs text-slate-400">
                          Search round trip, one way & multi-city schedules
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/manage-booking"
                      onClick={closeMenus}
                      className="group flex items-start gap-3.5 rounded-xl p-3 transition hover:bg-white/5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#163670]/60 text-[#E5C975] border border-[#D4AF37]/20">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                          Manage Booking
                        </p>
                        <p className="text-xs text-slate-400">
                          Seat selection, itinerary preview & boarding pass
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/flight-status"
                      onClick={closeMenus}
                      className="group flex items-start gap-3.5 rounded-xl p-3 transition hover:bg-white/5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#163670]/60 text-[#E5C975] border border-[#D4AF37]/20">
                        <Activity className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                          Flight Status
                        </p>
                        <p className="text-xs text-slate-400">
                          Simulated live gates, terminals & route telemetry
                        </p>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink
            to="/destinations"
            className={({ isActive }) =>
              `relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                isActive ? 'text-[#E5C975]' : 'text-slate-200 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                Destinations
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                  />
                )}
              </>
            )}
          </NavLink>

          {/* Travel Experience Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('experience')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'experience' ? null : 'experience')}
              aria-expanded={openDropdown === 'experience'}
              className={`relative flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                isExperienceActive || openDropdown === 'experience'
                  ? 'text-[#E5C975]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Travel Experience
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  openDropdown === 'experience' ? 'rotate-180' : ''
                }`}
              />
              {isExperienceActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                />
              )}
            </button>

            <AnimatePresence>
              {openDropdown === 'experience' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: LUXURY_EASE }}
                  className="absolute left-0 top-full pt-2.5 w-80"
                >
                  <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0A162E]/95 p-2.5 shadow-2xl backdrop-blur-2xl">
                    <Link
                      to="/experience#cabins"
                      onClick={closeMenus}
                      className="group flex items-start gap-3.5 rounded-xl p-3 transition hover:bg-white/5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#163670]/60 text-[#E5C975] border border-[#D4AF37]/20">
                        <Armchair className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                          Signature Cabins
                        </p>
                        <p className="text-xs text-slate-400">
                          Atelier First, Sovereign Business, Meridian & Horizon
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/experience#dining"
                      onClick={closeMenus}
                      className="group flex items-start gap-3.5 rounded-xl p-3 transition hover:bg-white/5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#163670]/60 text-[#E5C975] border border-[#D4AF37]/20">
                        <Utensils className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                          Dining & Lounges
                        </p>
                        <p className="text-xs text-slate-400">
                          On-demand culinary menus & private airport sanctuaries
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/experience"
                      onClick={closeMenus}
                      className="group flex items-start gap-3.5 rounded-xl p-3 transition hover:bg-white/5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#163670]/60 text-[#E5C975] border border-[#D4AF37]/20">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#E5C975] transition-colors">
                          Hospitality & Entertainment
                        </p>
                        <p className="text-xs text-slate-400">
                          4K OLED cinema, Starlink Wi-Fi & Swiss-trained crew
                        </p>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                isActive ? 'text-[#E5C975]' : 'text-slate-200 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                About Us
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                  />
                )}
              </>
            )}
          </NavLink>
        </nav>

        {/* Right Utility & CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {user ? (
            <div className="flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#0A162E]/80 pl-3.5 pr-2 py-1.5">
              <UserCheck className="h-3.5 w-3.5 text-[#E5C975]" />
              <span className="text-xs font-medium text-white max-w-[120px] truncate">
                {user.name}
              </span>
              <span className="rounded-full bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-semibold text-[#E5C975]">
                Platinum
              </span>
              <button
                type="button"
                onClick={signOut}
                title="Sign out"
                aria-label="Sign out"
                className="ml-1 rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSignInOpen(true)}
              className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-slate-100 transition hover:border-[#D4AF37]/50 hover:text-[#E5C975]"
            >
              Sign In
            </button>
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBookNow}
            className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-wide transition-all"
          >
            Book Now
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={handleBookNow}
            className="gold-gradient-btn rounded-full px-4 py-2 text-xs font-semibold"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0A162E]/80 text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#050C1B]/98 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-5">
              <Link
                to="/"
                onClick={closeMenus}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-white hover:bg-white/5"
              >
                Home
              </Link>
              <div className="rounded-xl bg-[#0A162E]/60 p-2 space-y-1">
                <p className="px-3 pt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5C975]">
                  Flights & Reservations
                </p>
                <Link
                  to="/flights"
                  onClick={closeMenus}
                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                >
                  Book a Flight
                </Link>
                <Link
                  to="/manage-booking"
                  onClick={closeMenus}
                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                >
                  Manage Booking
                </Link>
                <Link
                  to="/flight-status"
                  onClick={closeMenus}
                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                >
                  Flight Status
                </Link>
              </div>
              <Link
                to="/destinations"
                onClick={closeMenus}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-white hover:bg-white/5"
              >
                Destinations
              </Link>
              <Link
                to="/experience"
                onClick={closeMenus}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-white hover:bg-white/5"
              >
                Travel Experience
              </Link>
              <Link
                to="/about"
                onClick={closeMenus}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-white hover:bg-white/5"
              >
                About Us
              </Link>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                {user ? (
                  <div className="flex w-full items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#0A162E] px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{user.name}</p>
                      <p className="text-xs text-[#E5C975]">
                        {user.tier} · {user.miles.toLocaleString()} miles
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={signOut}
                      className="text-xs text-slate-300 underline"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setSignInOpen(true);
                    }}
                    className="w-full rounded-xl border border-white/15 py-3 text-sm font-semibold text-white"
                  >
                    Sign In to Executive Club
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
