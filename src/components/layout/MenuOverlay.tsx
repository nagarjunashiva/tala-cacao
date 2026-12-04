import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND_CONFIG } from '../../config/brand';
import { PRODUCTS } from '../../data/products';
import { useAppNavigation } from '../../context/NavigationContext';
import { useSmoothScroll } from '../../context/SmoothScrollContext';
import { RollingText } from '../ui/RollingText';
import { InteractiveBarCanvas } from '../../three/InteractiveBarCanvas';

interface MenuItemDef {
  label: string;
  to: string;
  eyebrow: string;
  previewType: 'bar' | 'photo';
  productIndex?: number;
  photoSrc?: string;
  caption: string;
}

const MENU_ITEMS: MenuItemDef[] = [
  {
    label: 'HOME',
    to: '/',
    eyebrow: '01 · FLAGSHIP',
    previewType: 'bar',
    productIndex: 0,
    caption: 'Single-estate Idukki cacao from wild pod to crisp glass snap.',
  },
  {
    label: 'ALL BARS',
    to: '/shop',
    eyebrow: '02 · CATALOG',
    previewType: 'bar',
    productIndex: 1,
    caption: 'Explore all small-lot dark & inclusion bars stone-ground in India.',
  },
  {
    label: 'TASTING FLIGHT',
    to: '/tasting-flight',
    eyebrow: '03 · GIFT BOX',
    previewType: 'bar',
    productIndex: 2,
    caption: 'Curate 4 or 6 single-estate bars & save 15% automatically.',
  },
  {
    label: 'OUR PROCESS',
    to: '/process',
    eyebrow: '04 · ROASTERY',
    previewType: 'photo',
    photoSrc: '/images/stone-grinding.jpg',
    caption: 'Five slow steps inside our Bengaluru granite melanger workshop.',
  },
  {
    label: 'STOCKISTS',
    to: '/process#stockists',
    eyebrow: '05 · TASTING ROOMS',
    previewType: 'photo',
    photoSrc: '/images/hand-snap-bar.jpg',
    caption: 'Independent specialty coffee bars & pantries carrying TĀLA.',
  },
];

export const MenuOverlay: React.FC = () => {
  const { isMenuOpen, setMenuOpen, navigateWithCurtain } = useAppNavigation();
  const { acquireScrollLock, releaseScrollLock } = useSmoothScroll();
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [renderOverlay, setRenderOverlay] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMenuOpen) {
      setRenderOverlay(true);
      acquireScrollLock('menu');
    } else {
      releaseScrollLock('menu');
    }
    return () => releaseScrollLock('menu');
  }, [isMenuOpen, acquireScrollLock, releaseScrollLock]);

  useEffect(() => {
    if (!renderOverlay || !containerRef.current) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (isMenuOpen) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          containerRef.current,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: prefersReduced ? 0.15 : 0.48,
            ease: 'expo.inOut',
          }
        );

        const items = linksRef.current?.querySelectorAll('.menu-link-row');
        if (items && items.length > 0 && !prefersReduced) {
          gsap.fromTo(
            items,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.52,
              stagger: 0.05,
              delay: 0.15,
              ease: 'power3.out',
            }
          );
        }
      });
      return () => ctx.revert();
    } else {
      const ctx = gsap.context(() => {
        gsap.to(containerRef.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: prefersReduced ? 0.12 : 0.4,
          ease: 'expo.inOut',
          onComplete: () => setRenderOverlay(false),
        });
      });
      return () => ctx.revert();
    }
  }, [isMenuOpen, renderOverlay]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen, setMenuOpen]);

  if (!renderOverlay) return null;

  const activeItem = MENU_ITEMS[hoveredIdx] ?? MENU_ITEMS[0];
  const previewProduct =
    PRODUCTS[activeItem.productIndex ?? 0] ?? PRODUCTS[0];

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#1C0F0B] px-6 pt-24 pb-8 text-[#F6EFE8] sm:px-12 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <nav
          ref={linksRef}
          className="flex flex-col gap-2 sm:gap-3 lg:col-span-7"
          aria-label="Primary pages"
        >
          {MENU_ITEMS.map((item, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <div key={item.label} className="overflow-hidden">
                <a
                  href={item.to}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithCurtain(item.to);
                  }}
                  className="menu-link-row group/roll flex items-baseline gap-4 py-1 text-left transition-colors"
                >
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#D89243]/80 sm:w-32">
                    {item.eyebrow}
                  </span>
                  <span
                    className={`font-display text-5xl sm:text-7xl xl:text-8xl tracking-tight transition-colors duration-300 ${
                      isActive ? 'text-[#E6AE5C]' : 'text-[#F6EFE8]'
                    }`}
                  >
                    <RollingText text={item.label} staggerMs={14} />
                  </span>
                </a>
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center">
          <div
            className="relative h-[430px] w-[340px] rounded-xl border border-[#D89243]/40 p-6 transition-colors duration-500 shadow-2xl"
            style={{
              backgroundColor:
                activeItem.previewType === 'bar'
                  ? previewProduct.colors.cardHoverBg
                  : '#2B1812',
            }}
          >
            {activeItem.previewType === 'bar' ? (
              <div className="h-[315px] w-full">
                <InteractiveBarCanvas
                  product={previewProduct}
                  hovered={hoveredIdx % 2 === 1}
                  scale={1.08}
                />
              </div>
            ) : (
              <div className="h-[315px] w-full overflow-hidden rounded-lg border border-[#F6EFE8]/25">
                <img
                  src={activeItem.photoSrc}
                  alt={activeItem.label}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <p className="mt-4 text-center font-body text-xs leading-relaxed text-[#F6EFE8]/90">
              {activeItem.caption}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 border-t border-[#F6EFE8]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#7D5A3C] ring-4 ring-[#7D5A3C]/25" />
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#D89243]">
            {BRAND_CONFIG.batchStatus}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono-tech text-xs text-[#F6EFE8]/75">
          <a
            href={`mailto:${BRAND_CONFIG.contactEmail}`}
            className="hover:text-[#D89243] transition-colors"
          >
            {BRAND_CONFIG.contactEmail}
          </a>
          {BRAND_CONFIG.socials.map((soc) =>
            soc.href.startsWith('http') ? (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="uppercase tracking-[0.14em] hover:text-[#D89243] transition-colors"
              >
                {soc.label} ({soc.handle})
              </a>
            ) : (
              <button
                key={soc.label}
                type="button"
                onClick={() => navigateWithCurtain(soc.href)}
                className="uppercase tracking-[0.14em] hover:text-[#D89243] transition-colors cursor-pointer"
              >
                {soc.label} ({soc.handle})
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};
