import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { nudjiConfig } from '../data/nudji';
import { Button } from './Button';

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, updateQty, clearCart } = useStore();

  if (!cartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Nudji Daily Saved Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) setCartOpen(false);
      }}
    >
      <div className="w-full max-w-md h-dvh bg-cream text-ink shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-brand-900/10">
            <div>
              <h2 className="font-display font-extrabold text-2xl uppercase text-brand-900">Your Saved Picks</h2>
              <p className="text-xs text-ink/60">Quick list before checking out on Shopee</p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="Close bag"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-brand-900/15 hover:bg-white"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6l-12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {cart.length === 0 ? (
              <div className="rounded-3xl bg-cream-dark/70 p-6 text-center space-y-3">
                <p className="font-display font-bold text-xl uppercase text-brand-900">Your bag is empty</p>
                <p className="text-sm text-ink/70">Explore Hojicha, Taro, or our Mix Pack to save your picks or shop straight on Shopee.</p>
                <Link
                  to="/products"
                  onClick={() => setCartOpen(false)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta underline underline-offset-4"
                >
                  Explore All Flavors
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.key} className="rounded-2xl bg-white p-4 border border-brand-900/10 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-lg uppercase text-brand-900 leading-tight">{item.name}</p>
                    <p className="text-xs text-ink/65">
                      {item.packLabel} • {item.priceLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.key, -1)}
                      aria-label="Decrease quantity"
                      className="w-7 h-7 rounded-full border border-brand-900/20 text-sm font-bold hover:bg-cream"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold min-w-[18px] text-center">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.key, 1)}
                      aria-label="Increase quantity"
                      className="w-7 h-7 rounded-full border border-brand-900/20 text-sm font-bold hover:bg-cream"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-5 border-t border-brand-900/10 space-y-3">
          <Button href={nudjiConfig.shop.shopeeUrl} variant="apricot" size="md" external className="w-full justify-between">
            Continue to Shopee
          </Button>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="w-full text-center text-xs text-ink/55 hover:text-terracotta underline underline-offset-4"
            >
              Clear saved list
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
