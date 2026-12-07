import { useState } from 'react';

/*
 * List of files currently available in public/images/.
 * Add filenames here when replacing placeholder slots (step-1.jpg, step-2.jpg, step-3.jpg, usecase-office.jpg).
 */
export const AVAILABLE_IMAGES = new Set([
  'about-sky.jpg',
  'benefits-product.jpg',
  'cta-product.jpg',
  'cta-sky.jpg',
  'flavor-hojicha.jpg',
  'flavor-mix.jpg',
  'flavor-taro.jpg',
  'hero-product.jpg',
  'usecase-morning.jpg',
  'usecase-travel.jpg',
  'usecase-workout.jpg',
]);

const TONE_CLASSES = {
  dark: 'from-[#582917] via-[#3D1C10] to-[#261109] text-white/90 border-white/15',
  green: 'from-[#582917] via-[#3D1C10] to-[#261109] text-white/90 border-white/15',
  terracotta: 'from-[#F18753] via-[#E56A36] to-[#C65221] text-white border-white/20',
  apricot: 'from-[#FAD089] via-[#F7B452] to-[#E99A34] text-ink border-brand-900/15',
  lime: 'from-[#FAD089] via-[#F7B452] to-[#E99A34] text-ink border-brand-900/15',
  sky: 'from-[#59AEE0] via-[#8ECBF0] to-[#E6F2FA] text-brand-900 border-brand-900/10',
  hojicha: 'from-[#DEC9A2] via-[#ECDEC2] to-[#F7EFE0] text-brand-900 border-brand-900/10',
  taro: 'from-[#DAC5E6] via-[#E9DCF0] to-[#F6EFFA] text-brand-900 border-brand-900/10',
  mix: 'from-[#F5D0A4] via-[#F6E2C5] to-[#FBF3E6] text-brand-900 border-brand-900/10',
  light: 'from-[#FFFDF9] via-[#FBF5EC] to-[#F1E4D3] text-brand-900 border-brand-900/10',
  cream: 'from-[#F1E4D3] via-[#F6ECDF] to-[#E8D6BE] text-brand-900 border-brand-900/10',
};

export function ImageSlot({
  src = 'placeholder.jpg',
  alt = 'Nudji Daily',
  width = 800,
  height = 800,
  eager = false,
  tone = 'cream',
  rounded = 'rounded-2xl',
  compact = false,
  className = '',
  imgClass = '',
}) {
  const cleanSrc = String(src).replace(/^\/+/, '');
  const [failed, setFailed] = useState(false);
  const exists = AVAILABLE_IMAGES.has(cleanSrc) && !failed;

  if (exists) {
    return (
      <div className={`relative overflow-hidden ${rounded} ${className}`}>
        <img
          src={`/images/${cleanSrc}`}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? undefined : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClass}`}
        />
      </div>
    );
  }

  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.cream;
  const isDarkTone = tone === 'dark' || tone === 'green' || tone === 'terracotta';
  const pillClass = isDarkTone ? 'bg-black/35 text-apricot border-white/15' : 'bg-white/85 text-brand-900 border-brand-900/15';
  const patternId = `nudji-grid-${cleanSrc.replace(/[^a-z0-9]/gi, '-')}-${tone}`;

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden border bg-gradient-to-br ${toneClass} ${rounded} flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.12]" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        <ellipse cx="330" cy="70" rx="95" ry="120" transform="rotate(-24 330 70)" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="70" cy="340" rx="110" ry="135" transform="rotate(-24 70 340)" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 px-4 py-3 flex flex-col items-center gap-2 max-w-[90%]">
        {!compact && (
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-current/20 bg-white/25 backdrop-blur-sm">
            <svg className="w-4 h-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <circle cx="8.5" cy="10.5" r="1.5" />
              <path d="m21 15-4.5-4.5L9 18" />
            </svg>
          </span>
        )}

        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide backdrop-blur-sm ${pillClass}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
          <span className="truncate max-w-[180px] sm:max-w-[220px]">{cleanSrc}</span>
        </span>

        {!compact && <p className="text-[11px] leading-snug opacity-75 max-w-[220px] line-clamp-2">{alt}</p>}
      </div>
    </div>
  );
}
