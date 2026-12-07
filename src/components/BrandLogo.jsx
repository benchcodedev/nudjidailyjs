export function BrandLogo({ variant = 'light', size = 'md', showDaily = true, registered = false, className = '' }) {
  if (size === 'giant') {
    return (
      <div className="w-full flex items-center justify-center py-2 sm:py-4 select-none" aria-label="nudji daily®">
        <span className="inline-flex items-baseline justify-center leading-none tracking-[-0.04em] font-brand font-black text-[clamp(3.2rem,10.2vw,8.25rem)]">
          <span className="text-terracotta inline-flex items-baseline lowercase">
            <span>nudj</span>
            <span className="relative inline-block">
              <span>ı</span>
              <svg
                aria-hidden="true"
                className="absolute -top-[0.06em] left-1/2 -translate-x-1/2 w-[0.34em] h-[0.24em]"
                viewBox="0 0 18 12"
              >
                <ellipse cx="9" cy="6" rx="8" ry="5" transform="rotate(-28 9 6)" fill="#F4A950" />
              </svg>
            </span>
          </span>
          <span className="text-brand-900 lowercase font-extrabold ml-[0.18em]">daily</span>
          <sup className="text-brand-900 text-[0.32em] font-bold -top-[1.45em] ml-[0.06em]">®</sup>
        </span>
      </div>
    );
  }

  const textColor = variant === 'terracotta' ? '#E56A36' : variant === 'ink' ? '#261109' : '#FFFFFF';
  const dotColor = variant === 'terracotta' ? '#F4A950' : variant === 'ink' ? '#E56A36' : '#F7B452';
  const dailyColor =
    variant === 'terracotta' ? 'text-brand-900/70' : variant === 'ink' ? 'text-terracotta' : 'text-apricot';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-full bg-apricot text-white shadow-sm shrink-0 ${
          size === 'lg' ? 'w-11 h-11' : 'w-9 h-9'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <circle cx="20" cy="20" r="20" fill="#F4A950" />
          <ellipse cx="20" cy="20" rx="6.5" ry="10.5" transform="rotate(-24 20 20)" fill="#FFFFFF" />
          <path d="M16.8 13.5 C19.5 18.5, 20.5 21.5, 23.2 26.5" stroke="#E56A36" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      </span>

      <span className="inline-flex items-baseline gap-1.5 leading-none">
        <span
          className={`relative inline-flex items-baseline font-brand font-black lowercase tracking-[-0.04em] ${
            size === 'lg' ? 'text-3xl' : 'text-2xl sm:text-[27px]'
          }`}
          style={{ color: textColor }}
        >
          <span>nudj</span>
          <span className="relative inline-block">
            <span>ı</span>
            <svg
              aria-hidden="true"
              className="absolute -top-[0.12em] left-1/2 -translate-x-1/2 w-[0.38em] h-[0.28em]"
              viewBox="0 0 14 10"
            >
              <ellipse cx="7" cy="5" rx="6" ry="3.8" transform="rotate(-28 7 5)" fill={dotColor} />
            </svg>
          </span>
        </span>
        {showDaily && (
          <span className={`font-display font-bold uppercase tracking-[0.14em] text-[11px] sm:text-xs ${dailyColor}`}>
            DAILY
          </span>
        )}
        {registered && (
          <span className="text-xs opacity-70" style={{ color: textColor }}>
            ®
          </span>
        )}
      </span>
    </span>
  );
}
