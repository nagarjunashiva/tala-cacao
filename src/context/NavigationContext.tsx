import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from './SmoothScrollContext';
import { BRAND_CONFIG } from '../config/brand';
import { CacaoPodMark } from '../components/ui/BrandVisuals';

interface NavigationContextValue {
  navigateWithCurtain: (to: string) => void;
  isMenuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isTransitioning: boolean;
}

const NavigationContext = createContext<NavigationContextValue>({
  navigateWithCurtain: () => {},
  isMenuOpen: false,
  setMenuOpen: () => {},
  isTransitioning: false,
});

const SCALLOP_PATH = [
  'M 0,120',
  'L 0,90',
  'C 35,10 145,10 180,90',
  'C 215,10 325,10 360,90',
  'C 395,10 505,10 540,90',
  'C 575,10 685,10 720,90',
  'C 755,10 865,10 900,90',
  'C 935,10 1045,10 1080,90',
  'C 1115,10 1225,10 1260,90',
  'C 1295,10 1405,10 1440,90',
  'L 1440,120 Z',
].join(' ');

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lenis, scrollToTop, refreshScrollTrigger } = useSmoothScroll();

  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const curtainRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const activeTweenRef = useRef<gsap.core.Timeline | null>(null);

  const navigateWithCurtain = useCallback(
    (to: string) => {
      setMenuOpen(false);

      if (to === location.pathname + location.search) {
        scrollToTop(false);
        return;
      }

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReduced || !curtainRef.current) {
        navigate(to);
        requestAnimationFrame(() => {
          const hashPart = to.split('#')[1];
          const hashEl = hashPart ? document.getElementById(hashPart) : null;
          if (hashEl && lenis) {
            lenis.scrollTo(hashEl, { immediate: true });
          } else {
            scrollToTop(true);
          }
          ScrollTrigger.refresh();
        });
        return;
      }

      if (activeTweenRef.current) {
        activeTweenRef.current.kill();
      }

      setIsTransitioning(true);
      const curtain = curtainRef.current;
      const badge = badgeRef.current;

      const tl = gsap.timeline({
        onComplete: () => {
          setIsTransitioning(false);
          gsap.set(curtain, { autoAlpha: 0, yPercent: 115 });
        },
      });
      activeTweenRef.current = tl;

      tl.set(curtain, { autoAlpha: 1, yPercent: 115 })
        .set(badge, { opacity: 0, y: 18 })
        .to(curtain, {
          yPercent: 0,
          duration: 0.55,
          ease: 'expo.inOut',
        })
        .to(
          badge,
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          '-=0.22'
        )
        .add(() => {
          navigate(to);
          const hashPart = to.split('#')[1];
          requestAnimationFrame(() => {
            refreshScrollTrigger();
            const hashEl = hashPart ? document.getElementById(hashPart) : null;
            if (hashEl && lenis) {
              lenis.scrollTo(hashEl, { immediate: true });
            } else if (hashEl) {
              hashEl.scrollIntoView();
            } else {
              scrollToTop(true);
            }
          });
        })
        .to(badge, { opacity: 0, y: -12, duration: 0.2, ease: 'power2.in' }, '+=0.08')
        .to(
          curtain,
          {
            yPercent: -115,
            duration: 0.55,
            ease: 'expo.inOut',
          },
          '-=0.12'
        );
    },
    [lenis, location.pathname, location.search, navigate, refreshScrollTrigger, scrollToTop]
  );

  return (
    <NavigationContext.Provider
      value={{
        navigateWithCurtain,
        isMenuOpen,
        setMenuOpen,
        isTransitioning,
      }}
    >
      {children}

      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ visibility: 'hidden', transform: 'translateY(115%)' }}
        className="pointer-events-none fixed inset-0 z-[120] flex flex-col justify-center bg-[#241712]"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute -top-20 left-0 h-20 w-full sm:-top-24 sm:h-24"
        >
          <path d={SCALLOP_PATH} fill="#241712" />
        </svg>

        <div
          ref={badgeRef}
          className="mx-auto flex flex-col items-center gap-3 text-[#E5C470]"
        >
          <CacaoPodMark className="h-14 w-10" color="#E5C470" />
          <span className="font-mono-tech text-xs tracking-[0.25em] text-[#F5ECE2]/80">
            {BRAND_CONFIG.name} · {BRAND_CONFIG.batchNumber}
          </span>
        </div>

        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute -bottom-20 left-0 h-20 w-full rotate-180 sm:-bottom-24 sm:h-24"
        >
          <path d={SCALLOP_PATH} fill="#241712" />
        </svg>
      </div>
    </NavigationContext.Provider>
  );
};

export function useAppNavigation() {
  return useContext(NavigationContext);
}
