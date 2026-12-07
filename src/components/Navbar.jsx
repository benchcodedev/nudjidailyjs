import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { nudjiConfig } from '../data/nudji';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setSearchOpen, setCartOpen, cartCount } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-900/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3' : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="container-nudji flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot rounded-full pr-1"
          aria-label={`${nudjiConfig.brand.name} — Back to Home`}
        >
          <BrandLogo variant="light" size="md" />
        </Link>

        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {nudjiConfig.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={Boolean(item.end)}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive ? 'text-apricot bg-white/10' : 'text-white/85 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute left-1/2 -bottom-0.5 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-apricot" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search flavors or articles"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-white/90 hover:text-apricot hover:bg-white/10 transition-colors"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open saved shopping list"
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-white/90 hover:text-apricot hover:bg-white/10 transition-colors"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-apricot text-ink text-[10px] font-bold flex items-center justify-center leading-none">
              {cartCount}
            </span>
          </button>

          <div className="hidden sm:block">
            <Button href={nudjiConfig.shop.shopeeUrl} variant="apricot" size="sm" external>
              Shop Now
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6l-12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            className="fixed top-0 right-0 z-50 h-dvh w-[84vw] max-w-[340px] bg-brand-900 text-white shadow-2xl border-l border-white/10 flex flex-col justify-between p-6 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Nudji Daily Mobile Menu"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  <BrandLogo variant="light" size="md" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 text-white hover:bg-white/10"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6l-12 12" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-1.5">
                {nudjiConfig.nav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={Boolean(item.end)}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-2xl font-display font-bold text-2xl uppercase tracking-wide transition-colors ${
                        isActive ? 'bg-apricot text-ink' : 'text-white/90 hover:bg-white/10'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && <span className="w-2 h-2 rounded-full bg-brand-900" />}
                      </>
                    )}
                  </NavLink>
                ))}

                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  <Link to="/lifestyle" onClick={() => setMobileOpen(false)} className="text-xs font-medium text-white/80 hover:text-apricot px-3 py-1.5 rounded-full bg-white/5">
                    Lifestyle Stories
                  </Link>
                  <Link to="/reviews" onClick={() => setMobileOpen(false)} className="text-xs font-medium text-white/80 hover:text-apricot px-3 py-1.5 rounded-full bg-white/5">
                    Reviews
                  </Link>
                </div>
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <Button href={nudjiConfig.shop.shopeeUrl} variant="apricot" size="md" external className="w-full justify-between">
                Shop Now on Shopee
              </Button>
              <p className="text-xs text-white/60 text-center">
                Instagram{' '}
                <a href={nudjiConfig.brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-apricot hover:underline">
                  {nudjiConfig.brand.instagramHandle}
                </a>
              </p>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
