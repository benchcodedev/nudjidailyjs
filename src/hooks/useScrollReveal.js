import { useEffect } from 'react';

export function useScrollReveal(key = '') {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!elements.length) return undefined;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }

    const revealVisibleOrPassed = () => {
      const triggerY = window.innerHeight + 180;
      elements.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          el.classList.add('is-revealed');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 180) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '180px 0px 180px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    const rafId = window.requestAnimationFrame(revealVisibleOrPassed);
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    window.addEventListener('resize', revealVisibleOrPassed, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleOrPassed);
      window.removeEventListener('resize', revealVisibleOrPassed);
    };
  }, [key]);
}
