import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  acquireScrollLock: (key: string) => void;
  releaseScrollLock: (key: string) => void;
  scrollToTop: (immediate?: boolean) => void;
  refreshScrollTrigger: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  acquireScrollLock: () => {},
  releaseScrollLock: () => {},
  scrollToTop: () => {},
  refreshScrollTrigger: () => {},
});

/**
 * Single Lenis instance synced to GSAP ScrollTrigger via gsap.ticker with lagSmoothing(0).
 * Automatically refreshes ScrollTrigger measurements once fonts settle or body resizes.
 */
export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const [lenisState, setLenisState] = useState<Lenis | null>(null);
  const activeLocksRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    setLenisState(lenis);

    if (activeLocksRef.current.size > 0) {
      lenis.stop();
    }

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let refreshTimer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };

    if ('fonts' in document) {
      document.fonts.ready.then(scheduleRefresh);
    }

    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);

    return () => {
      window.clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const acquireScrollLock = useCallback((key: string) => {
    activeLocksRef.current.add(key);
    lenisRef.current?.stop();
  }, []);

  const releaseScrollLock = useCallback((key: string) => {
    activeLocksRef.current.delete(key);
    if (activeLocksRef.current.size === 0) {
      lenisRef.current?.start();
    }
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const refreshScrollTrigger = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        lenis: lenisState,
        acquireScrollLock,
        releaseScrollLock,
        scrollToTop,
        refreshScrollTrigger,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
};

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
