import { nudjiConfig } from '../../data/nudji';

export function Marquee({ items = nudjiConfig.marqueeItems }) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="marquee-wrapper bg-brand-900 border-y border-cream/10 py-3.5 text-cream"
      aria-label="Nudji Daily highlights"
    >
      <div className="marquee-track">
        {[0, 1].map((groupIdx) => (
          <div
            key={groupIdx}
            aria-hidden={groupIdx === 1}
            className="flex shrink-0 items-center"
          >
            {repeated.map((label, idx) => (
              <span key={`${groupIdx}-${idx}`} className="inline-flex items-center">
                <span className="font-display font-bold uppercase tracking-[0.14em] text-sm sm:text-base whitespace-nowrap px-4 sm:px-6 text-cream">
                  {label}
                </span>
                <span className="text-apricot font-display font-bold text-lg select-none" aria-hidden="true">
                  +
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
