import { Info } from 'lucide-react';

interface SimulationBannerProps {
  message?: string;
  compact?: boolean;
}

export function SimulationBanner({
  message = 'Preview Environment: Displayed routes, fares, seat maps, and booking confirmations are simulated sample data for demonstration only. No real reservations or payments are processed.',
  compact = false,
}: SimulationBannerProps) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border border-[#D4AF37]/25 bg-[#0A162E]/85 text-[#CBD5E1] ${
        compact ? 'px-3.5 py-2.5 text-xs' : 'px-4 py-3 text-xs sm:text-sm'
      }`}
      role="note"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C975]" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
