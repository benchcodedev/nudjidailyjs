import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { productsData } from '../data/products';
import { articlesData } from '../data/articles';

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [searchOpen]);

  const items = useMemo(() => {
    const variants = productsData.variants.map((v) => ({
      type: 'Product',
      title: `${v.name} — ${v.subtitle}`,
      excerpt: v.shortDescription,
      to: `/products/${v.slug}`,
    }));
    const articles = articlesData.items.map((a) => ({
      type: `Article • ${a.category}`,
      title: a.title,
      excerpt: a.excerpt,
      to: `/resources/${a.slug}`,
    }));
    return [...variants, ...articles];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 6);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/65 backdrop-blur-sm p-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Search Nudji Daily"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="w-full max-w-xl rounded-3xl bg-cream text-ink shadow-2xl border border-brand-900/15 overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-brand-900/10 bg-white">
          <svg className="w-5 h-5 text-brand-900/60 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <label htmlFor="global-search-input" className="sr-only">
            Search flavors or articles
          </label>
          <input
            id="global-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search flavors (Hojicha, Taro, Mix Pack) or articles..."
            className="w-full bg-transparent text-sm sm:text-base text-ink placeholder:text-ink/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-cream text-ink/70"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6l-12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink/60">No matches found for &ldquo;{query}&rdquo;.</p>
          ) : (
            filtered.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSearchOpen(false)}
                className="block rounded-2xl p-3.5 hover:bg-white transition-colors"
              >
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.14em] text-terracotta bg-apricot/35 px-2.5 py-0.5 rounded-full mb-1">
                  {item.type}
                </span>
                <h3 className="font-display font-bold text-lg uppercase text-ink leading-tight">{item.title}</h3>
                <p className="text-xs text-ink/65 line-clamp-1 mt-0.5">{item.excerpt}</p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
