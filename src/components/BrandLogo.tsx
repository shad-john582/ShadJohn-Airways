interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const primaryText = variant === 'light' ? 'text-white' : 'text-[#050C1B]';
  const secondaryText = variant === 'light' ? 'text-[#E5C975]' : 'text-[#9E7B1C]';

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F2042] to-[#050C1B] border border-[#D4AF37]/40 shadow-[0_6px_20px_-4px_rgba(212,175,55,0.3)] transition-transform duration-300 group-hover:scale-[1.03]">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M8 29L22.5 8.5C23.4 7.2 25.3 7.2 26.2 8.5L32 17.2L17.5 22L30.5 29.5H8Z"
            fill="url(#sj-gold-wing)"
          />
          <path
            d="M15 24.5L31.5 19.5"
            stroke="#050C1B"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.45"
          />
          <defs>
            <linearGradient
              id="sj-gold-wing"
              x1="8"
              y1="7"
              x2="32"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F6E6AD" />
              <stop offset="0.52" stopColor="#D4AF37" />
              <stop offset="1" stopColor="#A6801E" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-[1.35rem] font-semibold tracking-[0.06em] uppercase ${primaryText}`}
          >
            ShadJohn
          </span>
          <span
            className={`mt-0.5 text-[0.62rem] font-semibold tracking-[0.34em] uppercase ${secondaryText}`}
          >
            Airways
          </span>
        </div>
      )}
    </div>
  );
}
