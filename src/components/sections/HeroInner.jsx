import { Link } from 'react-router-dom';
import { Icon } from '../Icon';

export function HeroInner({ breadcrumb, title, subtitle, bgClass = 'hero-botanical-bg', children }) {
  return (
    <section className={`${bgClass} relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 md:min-h-[46vh] flex items-end text-cream`}>
      {/* Subtle warm roasted oat ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-terracotta/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-apricot/15 blur-3xl"
      />

      <div className="container-nudji relative z-10 w-full">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-cream/70">
            <li>
              <Link to="/" className="hover:text-apricot transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevron-right" className="w-3.5 h-3.5 text-cream/40" />
            </li>
            <li className="text-apricot font-semibold" aria-current="page">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <h1 className="heading-display text-white max-w-4xl">{title}</h1>

        {subtitle && (
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-cream/80 leading-relaxed">{subtitle}</p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
