const TONES = {
  light: 'border-white/30 text-white/90 bg-white/5',
  apricot: 'border-apricot/55 text-apricot bg-apricot/10',
  lime: 'border-apricot/55 text-apricot bg-apricot/10',
  terracotta: 'border-terracotta/40 text-terracotta bg-terracotta/10',
  dark: 'border-terracotta/40 text-terracotta bg-terracotta/[0.06]',
};

export function SectionLabel({ tone = 'dark', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase ${
        TONES[tone] || TONES.dark
      } ${className}`}
    >
      {children}
    </span>
  );
}
