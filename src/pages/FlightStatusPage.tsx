import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, Plane, Search } from 'lucide-react';
import { MOCK_FLIGHT_STATUSES } from '../data/mockFlights';
import { SimulationBanner } from '../components/SimulationBanner';
import { Reveal } from '../components/MotionPrimitives';
import type { FlightStatusRecord } from '../types/airline';

function statusBadgeClasses(status: FlightStatusRecord['status']) {
  switch (status) {
    case 'In Flight':
      return 'border-sky-400/40 bg-sky-400/15 text-sky-300';
    case 'Boarding':
      return 'border-amber-400/40 bg-amber-400/15 text-amber-300';
    case 'Landed':
      return 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300';
    default:
      return 'border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#E5C975]';
  }
}

export function FlightStatusPage() {
  const [query, setQuery] = useState('');

  const filtered = MOCK_FLIGHT_STATUSES.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.flightNumber.toLowerCase().includes(q) ||
      item.originCity.toLowerCase().includes(q) ||
      item.destinationCity.toLowerCase().includes(q) ||
      item.originCode.toLowerCase().includes(q) ||
      item.destinationCode.toLowerCase().includes(q)
    );
  });

  return (
    <main className="min-h-screen bg-[#050C1B] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E5C975]">
            Operations Telemetry Preview
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-5xl">
            Flight Status
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Track simulated departure gates, terminals, and en-route flight progress across our global network.
          </p>
        </Reveal>

        <div className="mt-6">
          <SimulationBanner compact />
        </div>

        {/* Search Filter */}
        <div className="mt-6 rounded-3xl border border-[#D4AF37]/25 bg-[#0A162E] p-5">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C975]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by flight number (e.g. SJ101), city, or airport code..."
              className="w-full rounded-2xl border border-white/15 bg-[#050C1B] py-3.5 pl-11 pr-4 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {filtered.map((flight, idx) => (
            <motion.article
              key={flight.flightNumber}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-3xl border border-white/10 bg-[#0A162E] p-6 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-[#163670]/70 px-3 py-1.5 font-mono-code text-sm font-semibold text-[#E5C975]">
                    {flight.flightNumber}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{flight.route}</p>
                    <p className="text-xs text-slate-400">
                      {flight.aircraft} · {flight.terminal} · Gate {flight.gate}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${statusBadgeClasses(
                    flight.status
                  )}`}
                >
                  <Activity className="h-3.5 w-3.5" />
                  {flight.status}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-3">
                  <p className="font-display text-3xl font-semibold text-white">
                    {flight.originCode}
                  </p>
                  <p className="text-xs text-slate-400">{flight.originCity}</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-mono-code text-xs text-[#E5C975]">
                    <Clock className="h-3 w-3" />
                    Dep {flight.estimatedDep}
                  </p>
                </div>

                <div className="sm:col-span-6">
                  <div className="flex justify-between text-[11px] text-slate-400 mb-2">
                    <span>{flight.progressPercent}% Complete</span>
                    {flight.altitudeFt && <span>Cruise: {flight.altitudeFt}</span>}
                  </div>
                  <div className="relative h-2 w-full rounded-full bg-[#050C1B]">
                    <div
                      style={{ width: `${flight.progressPercent}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#1E468C] to-[#D4AF37]"
                    />
                    <Plane
                      style={{ left: `calc(${Math.min(95, Math.max(2, flight.progressPercent))}% - 8px)` }}
                      className="absolute -top-1.5 h-5 w-5 text-[#E5C975]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-3 sm:text-right">
                  <p className="font-display text-3xl font-semibold text-white">
                    {flight.destinationCode}
                  </p>
                  <p className="text-xs text-slate-400">{flight.destinationCity}</p>
                  <p className="mt-1 font-mono-code text-xs text-[#E5C975]">
                    Arr {flight.estimatedArr}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}

          {filtered.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-[#0A162E] p-10 text-center text-sm text-slate-400">
              No simulated flights matched "{query}". Try SJ101, SJ204, or London.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
