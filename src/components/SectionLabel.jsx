const TONES = {
  light: 'border-white/25 text-white/85',
  apricot: 'border-apricot/40 text-apricot',
  lime: 'border-apricot/40 text-apricot',
  terracotta: 'border-terracotta/30 text-terracotta',
  dark: 'border-brand-900/20 text-brand-900/75',
};

export function SectionLabel({ tone = 'dark', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase ${
        TONES[tone] || TONES.dark
      } ${className}`}
    >
      {children}
    </span>
  );
}
