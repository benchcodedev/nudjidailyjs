import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SearchModal } from './SearchModal';
import { CartDrawer } from './CartDrawer';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useScrollReveal(pathname);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-apricot focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to main content
      </a>

      <Navbar />

      <main key={pathname} id="main-content" className="flex-1 page-enter">
        {children}
      </main>

      <Footer />
      <SearchModal />
      <CartDrawer />
    </>
  );
}
