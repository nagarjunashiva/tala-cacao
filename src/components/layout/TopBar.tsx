import React, { useEffect, useMemo, useState } from 'react';
import { BRAND_CONFIG } from '../../config/brand';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useAppNavigation } from '../../context/NavigationContext';
import { useSmoothScroll } from '../../context/SmoothScrollContext';
import { CacaoPodMark } from '../ui/BrandVisuals';

/**
 * Rich Dark-Ganache minimalist top navbar:
 * - Left: Caramel-gold cacao mark & wordmark
 * - Center: Clean text nav links
 * - Right: Search, Account, Cart badge + mobile Menu trigger
 */
export const TopBar: React.FC = () => {
  const { totalItemsCount, openCart, addBar, applyPromoCode, promoCode } =
    useCart();
  const { navigateWithCurtain, isMenuOpen, setMenuOpen } = useAppNavigation();
  const { acquireScrollLock, releaseScrollLock } = useSmoothScroll();

  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (searchOpen || accountOpen) {
      acquireScrollLock('topbar-modal');
    } else {
      releaseScrollLock('topbar-modal');
    }
    return () => releaseScrollLock('topbar-modal');
  }, [searchOpen, accountOpen, acquireScrollLock, releaseScrollLock]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.shortNotes.some((n) => n.toLowerCase().includes(q)) ||
        `${p.cacaoPercent}%`.includes(q)
    );
  }, [query]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[90] border-b border-[#E5B45C]/20 bg-[#1E0F0A]/94 backdrop-blur-md text-[#F5E7D9] shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateWithCurtain('/');
            }}
            className="group flex items-center gap-2.5"
          >
            <CacaoPodMark
              className="h-5 w-3.5 transition-transform duration-300 group-hover:rotate-6"
              color="#E5B45C"
            />
            <span className="font-luxury-serif text-lg sm:text-xl font-semibold tracking-wider text-[#F5E7D9]">
              {BRAND_CONFIG.name}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {[
              { label: 'Shop', to: '/shop' },
              { label: 'Tasting Flight', to: '/tasting-flight' },
              { label: 'Our Craft', to: '/process' },
              { label: 'Stockists', to: '/process#stockists' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.to}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithCurtain(link.to);
                }}
                className="font-body text-xs font-medium uppercase tracking-[0.14em] text-[#F5E7D9]/80 hover:text-[#E5B45C] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#E5B45C] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setAccountOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search chocolates"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#F5E7D9]/80 hover:bg-[#F5E7D9]/10 hover:text-[#E5B45C] transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setAccountOpen((v) => !v);
              }}
              aria-label="Taster account & batch perks"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#F5E7D9]/80 hover:bg-[#F5E7D9]/10 hover:text-[#E5B45C] transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20a7 7 0 0 1 14 0" />
              </svg>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart (${totalItemsCount} items)`}
              className="relative flex h-9 items-center gap-2 rounded-full border border-[#E5B45C]/45 bg-[#311A12] px-3.5 text-[#F5E7D9] transition-transform duration-200 hover:scale-[1.04] hover:border-[#E5B45C] cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 text-[#E5B45C]"
                aria-hidden="true"
              >
                <path d="M6 7h12l1 13H5L6 7z" />
                <path d="M9 7V5a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="font-mono-tech text-[11px] font-bold tabular-nums">
                {totalItemsCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              className="flex md:hidden h-9 items-center px-2.5 rounded-full border border-[#E5B45C]/35 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#F5E7D9] cursor-pointer"
            >
              {isMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-[115] flex items-start justify-center bg-[#1A0D09]/70 pt-24 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Search chocolates"
          onClick={() => setSearchOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#E5B45C]/30 bg-[#F2E2D0] p-6 shadow-2xl text-[#24130D]"
          >
            <div className="flex items-center gap-3 border-b border-[#24130D]/15 pb-3">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search origin, cacao %, or tasting notes (e.g. Pistachio, 72%, Rose)..."
                className="flex-1 bg-transparent font-body text-sm text-[#24130D] placeholder:text-[#24130D]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="font-mono-tech text-xs text-[#24130D]/55 hover:text-[#24130D] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="mt-4 max-h-80 space-y-2 overflow-y-auto tala-scroll">
              {searchResults.length === 0 ? (
                <p className="py-8 text-center font-body text-sm text-[#24130D]/60">
                  No single-origin bars matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                searchResults.map((bar) => (
                  <div
                    key={bar.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#24130D]/12 bg-[#E6D2BE] p-3 hover:border-[#24130D]/35 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        navigateWithCurtain(`/product/${bar.slug}`);
                      }}
                      className="flex flex-1 items-center gap-3 text-left cursor-pointer"
                    >
                      <span
                        className="flex h-11 w-9 shrink-0 items-center justify-center rounded-lg font-mono-tech text-[10px] font-bold"
                        style={{
                          backgroundColor: bar.colors.wrapperPrimary,
                          color: bar.colors.foilAccent,
                        }}
                      >
                        {bar.cacaoPercent}%
                      </span>
                      <div>
                        <p className="font-condensed text-lg font-bold uppercase leading-tight">
                          {bar.title}
                        </p>
                        <p className="font-body text-xs text-[#24130D]/65">
                          {bar.shortNotes.join(' · ')}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        addBar(bar, 'single', 1);
                      }}
                      className="rounded-full bg-[#24130D] px-3.5 py-1.5 font-mono-tech text-[11px] font-bold text-[#E5B45C] hover:bg-[#8F2E1E] hover:text-[#F5E7D9] transition-colors cursor-pointer"
                    >
                      + {BRAND_CONFIG.currencySymbol}
                      {bar.price}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {accountOpen && (
        <div
          className="fixed inset-0 z-[115] flex items-start justify-end bg-[#1A0D09]/55 pt-20 px-4 sm:px-8 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Taster Account"
          onClick={() => setAccountOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#E5B45C]/30 bg-[#F2E2D0] p-6 shadow-2xl text-[#24130D]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#8F2E1E]">
                  TASTER CLUB · {BRAND_CONFIG.batchNumber}
                </p>
                <h3 className="mt-1 font-luxury-serif text-2xl font-semibold">
                  Small-Batch Cellar
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                className="text-sm text-[#24130D]/55 hover:text-[#24130D] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-[#24130D]/15 bg-[#E6D2BE] p-4">
              <p className="font-mono-tech text-[10px] font-bold text-[#5A6B46]">
                WELCOME PERK AVAILABLE
              </p>
              <p className="mt-1 font-body text-sm text-[#24130D]/80">
                Apply <strong className="font-mono-tech">TALA10</strong> for 10%
                off your next cold-pack shipment.
              </p>
              <button
                type="button"
                onClick={() => {
                  applyPromoCode('TALA10');
                  setAccountOpen(false);
                  openCart();
                }}
                className="mt-3 rounded-full bg-[#24130D] px-4 py-1.5 font-mono-tech text-[11px] font-bold text-[#E5B45C] hover:bg-[#8F2E1E] hover:text-[#F5E7D9] transition-colors cursor-pointer"
              >
                {promoCode === 'TALA10'
                  ? 'TALA10 ACTIVE ✓'
                  : 'APPLY TALA10 TO BAG'}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#24130D]/15 pt-4 text-xs">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(false);
                  navigateWithCurtain('/tasting-flight');
                }}
                className="font-mono-tech font-bold underline cursor-pointer"
              >
                Curate Tasting Box →
              </button>
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(false);
                  navigateWithCurtain('/process');
                }}
                className="font-mono-tech text-[#24130D]/70 hover:text-[#24130D] cursor-pointer"
              >
                Batch Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
