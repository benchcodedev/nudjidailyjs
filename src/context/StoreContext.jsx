import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState(() => readStorage('nudji_favorites', []));
  const [cart, setCart] = useState(() => readStorage('nudji_cart', []));

  useEffect(() => {
    try {
      window.localStorage.setItem('nudji_favorites', JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem('nudji_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const value = useMemo(() => {
    const toggleFavorite = (slug) => {
      setFavorites((prev) =>
        prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
      );
    };

    const isFavorite = (slug) => favorites.includes(slug);

    const addToCart = (item) => {
      const qtyToAdd = Math.max(1, Number(item.qty) || 1);
      const packLabel = item.packLabel || '6-Sachet Pack';
      const priceLabel = item.priceLabel || 'Rp134,000';
      const key = `${item.slug}__${packLabel}`;
      setCart((prev) => {
        const existing = prev.find((c) => c.key === key);
        if (existing) {
          return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + qtyToAdd } : c));
        }
        return [
          ...prev,
          {
            key,
            slug: item.slug,
            name: item.name,
            packLabel,
            priceLabel,
            qty: qtyToAdd,
          },
        ];
      });
      setCartOpen(true);
    };

    const updateQty = (key, delta) => {
      setCart((prev) =>
        prev
          .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
          .filter((c) => c.qty > 0)
      );
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

    return {
      searchOpen,
      setSearchOpen,
      cartOpen,
      setCartOpen,
      favorites,
      toggleFavorite,
      isFavorite,
      cart,
      addToCart,
      updateQty,
      clearCart,
      cartCount,
    };
  }, [searchOpen, cartOpen, favorites, cart]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
