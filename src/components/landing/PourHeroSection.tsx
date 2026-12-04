import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '../../context/SmoothScrollContext';
import { useAppNavigation } from '../../context/NavigationContext';
import { PourHeroCanvas } from './PourHeroCanvas';

gsap.registerPlugin(ScrollTrigger);

interface BeatSpec {
  id: number;
  targetProgress: number;
  eyebrow: string;
  headline: string;
  copy: string;
  ctaLabel: string;
  ctaTo: string;
}

const BEATS: BeatSpec[] = [
  {
    id: 1,
    targetProgress: 0.04,
    eyebrow: 'SINGLE ORIGIN · 72% CACAO',
    headline: 'THE PERFECT SNAP.',
    copy: 'Wild-fermented Idukki cacao roasted low and stone-conched 48 hours for a satin sheen and glass-crisp crack.',
    ctaLabel: 'Shop Now',
    ctaTo: '/shop',
  },
  {
    id: 2,
    targetProgress: 0.38,
    eyebrow: 'TEMPERED VELVET',
    headline: 'LET IT FLOW.',
    copy: 'Pure cacao butter tempered to 31.5°C and poured warm by hand. Rich dark cherry depth with zero soy lecithin.',
    ctaLabel: 'Shop Now',
    ctaTo: '/shop',
  },
  {
    id: 3,
    targetProgress: 0.66,
    eyebrow: 'LAYER 03',
    headline: 'DRIZZLED TO PERFECTION.',
    copy: 'Slender golden ribbons of salted caramel praline woven warm across mirror-gloss dark ganache.',
    ctaLabel: 'Shop Now',
    ctaTo: '/shop',
  },
  {
    id: 4,
    targetProgress: 0.92,
    eyebrow: 'HAND-TOPPED · SMALL BATCH',
    headline: 'CRAFTED FOR KEEPING.',
    copy: 'Roasted hazelnut halves, crushed pistachios, and flaky coastal sea salt nestled into parchment-lined keepsake boxes.',
    ctaLabel: 'Build Your Gift Box',
    ctaTo: '/tasting-flight',
  },
];

export const PourHeroSection: React.FC = () => {
  const { lenis } = useSmoothScroll();
  const { navigateWithCurtain } = useAppNavigation();

  const sectionRef = useRef<HTMLElement>(null);
  const pourProgressRef = useRef(0);
  const [activeStage, setActiveStage] = useState(1);
  const [hudVisible, setHudVisible] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          pourProgressRef.current = p;

          let nextStage = 1;
          if (p >= 0.78) nextStage = 4;
          else if (p >= 0.55) nextStage = 3;
          else if (p >= 0.25) nextStage = 2;

          setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom 75%',
        onEnter: () => setHudVisible(true),
        onEnterBack: () => setHudVisible(true),
        onLeave: () => setHudVisible(false),
        onLeaveBack: () => setHudVisible(true),
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleJumpStage = (targetProgress: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const maxTravel = section.offsetHeight - window.innerHeight;
    const targetY = section.offsetTop + maxTravel * targetProgress;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Bean-to-bar pouring craftsmanship"
      className="relative"
    >
      {/* Sticky Right-Half Visual Stage */}
      <div className="pointer-events-none sticky top-0 z-20 h-screen w-full overflow-hidden">
        <div className="absolute bottom-4 left-0 right-0 h-[48vh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[52%]">
          <PourHeroCanvas progressRef={pourProgressRef} />
        </div>
      </div>

      {/* 3 Chocolate-Toned Stacked Color Bands */}
      <div className="relative z-10 -mt-[100vh]">
        {/* BAND 1: Warm Whipped Cocoa Cream #F2E2D0 -> #EAD1B8 */}
        <div
          style={{
            background:
              'linear-gradient(180deg, #F2E2D0 0%, #EAD1B8 100%)',
          }}
          className="relative flex min-h-[92vh] items-start lg:items-center px-6 pt-28 pb-[52vh] sm:px-12 lg:py-24 text-[#24130D]"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-lg lg:w-[46%]">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F2E1E]">
                {BEATS[0].eyebrow}
              </p>
              <h1 className="mt-4 font-luxury-serif text-5xl sm:text-7xl lg:text-[5.2rem] font-semibold leading-[0.95] tracking-tight text-[#24130D]">
                {BEATS[0].headline}
              </h1>
              <p className="mt-5 max-w-md font-body text-sm sm:text-base leading-relaxed text-[#24130D]/80">
                {BEATS[0].copy}
              </p>
              <button
                type="button"
                onClick={() => navigateWithCurtain(BEATS[0].ctaTo)}
                className="relative z-30 mt-7 inline-flex items-center rounded-full bg-[#24130D] px-7 py-3.5 font-body text-xs sm:text-sm font-semibold tracking-wide text-[#F5E7D9] shadow-md transition-transform duration-300 hover:scale-[1.03] hover:bg-[#3A1E15] cursor-pointer"
              >
                {BEATS[0].ctaLabel}
              </button>
            </div>
          </div>
        </div>

        {/* BAND 2: Hazelnut Milk Chocolate Praline #C9966D -> #B47D55 */}
        <div
          style={{
            background:
              'linear-gradient(180deg, #D3A47E 0%, #BF8960 100%)',
          }}
          className="flex min-h-[100vh] items-start lg:items-center px-6 pt-24 pb-[52vh] sm:px-12 lg:py-24 text-[#1E0E08]"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-lg lg:w-[46%]">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.24em] text-[#3F190D]">
                {BEATS[1].eyebrow}
              </p>
              <h2 className="mt-4 font-luxury-serif text-5xl sm:text-7xl lg:text-[5.2rem] font-semibold leading-[0.95] tracking-tight">
                {BEATS[1].headline}
              </h2>
              <p className="mt-5 max-w-md font-body text-sm sm:text-base leading-relaxed text-[#1E0E08]/85">
                {BEATS[1].copy}
              </p>
              <button
                type="button"
                onClick={() => navigateWithCurtain(BEATS[1].ctaTo)}
                className="relative z-30 mt-7 inline-flex items-center rounded-full bg-[#1E0E08] px-7 py-3.5 font-body text-xs sm:text-sm font-semibold tracking-wide text-[#F5E7D9] shadow-md transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
              >
                {BEATS[1].ctaLabel}
              </button>
            </div>
          </div>
        </div>

        {/* BAND 3 + BEAT 4: Deep 72% Dark Chocolate Ganache #1A0D09 */}
        <div
          style={{
            background:
              'linear-gradient(180deg, #27130D 0%, #1A0D09 55%, #160A07 100%)',
          }}
          className="text-[#F5E7D9]"
        >
          <div className="flex min-h-[85vh] items-start lg:items-center px-6 pt-24 pb-[52vh] sm:px-12 lg:py-24">
            <div className="mx-auto w-full max-w-7xl">
              <div className="max-w-lg lg:w-[46%]">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B45C]">
                  {BEATS[2].eyebrow}
                </p>
                <h2 className="mt-4 font-luxury-serif text-5xl sm:text-7xl lg:text-[5.2rem] font-semibold leading-[0.95] tracking-tight text-[#F5E7D9]">
                  {BEATS[2].headline}
                </h2>
                <p className="mt-5 max-w-md font-body text-sm sm:text-base leading-relaxed text-[#D2BFB2]">
                  {BEATS[2].copy}
                </p>
                <button
                  type="button"
                  onClick={() => navigateWithCurtain(BEATS[2].ctaTo)}
                  className="relative z-30 mt-7 inline-flex items-center rounded-full bg-[#E3C6A8] px-7 py-3.5 font-body text-xs sm:text-sm font-semibold tracking-wide text-[#1A0D09] shadow-md transition-transform duration-300 hover:scale-[1.03] hover:bg-[#F5E7D9] cursor-pointer"
                >
                  {BEATS[2].ctaLabel}
                </button>
              </div>
            </div>
          </div>

          <div className="flex min-h-[85vh] items-start lg:items-center px-6 pt-16 pb-[54vh] sm:px-12 lg:py-24">
            <div className="mx-auto w-full max-w-7xl">
              <div className="max-w-lg lg:w-[46%]">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B45C]">
                  {BEATS[3].eyebrow}
                </p>
                <h2 className="mt-4 font-luxury-serif text-5xl sm:text-7xl lg:text-[5.2rem] font-semibold leading-[0.95] tracking-tight text-[#F5E7D9]">
                  {BEATS[3].headline}
                </h2>
                <p className="mt-5 max-w-md font-body text-sm sm:text-base leading-relaxed text-[#D2BFB2]">
                  {BEATS[3].copy}
                </p>
                <button
                  type="button"
                  onClick={() => navigateWithCurtain(BEATS[3].ctaTo)}
                  className="relative z-30 mt-7 inline-flex items-center rounded-full bg-[#E3C6A8] px-7 py-3.5 font-body text-xs sm:text-sm font-semibold tracking-wide text-[#1A0D09] shadow-md transition-transform duration-300 hover:scale-[1.03] hover:bg-[#F5E7D9] cursor-pointer"
                >
                  {BEATS[3].ctaLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom-Right Shop Now Pill + 4-Dot Stage Progress Indicator */}
      <div
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-3 transition-all duration-300 ${
          hudVisible
            ? 'opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 translate-y-3'
        }`}
      >
        <div
          aria-label="Scroll crafting progress"
          className="flex items-center gap-2 rounded-full border border-[#E5B45C]/30 bg-[#1E0F0A]/90 px-3.5 py-2.5 backdrop-blur-md shadow-lg"
        >
          {BEATS.map((beat) => {
            const isActive = activeStage === beat.id;
            return (
              <button
                key={beat.id}
                type="button"
                aria-label={`Jump to stage ${beat.id}: ${beat.headline}`}
                onClick={() => handleJumpStage(beat.targetProgress)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-6 bg-[#E5B45C]'
                    : 'w-2 bg-[#F5E7D9]/35 hover:bg-[#F5E7D9]/70'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigateWithCurtain('/shop')}
          className="rounded-full border border-[#E5B45C]/40 bg-[#1E0F0A] px-5 py-2.5 font-body text-xs font-semibold tracking-wide text-[#F5E7D9] shadow-xl transition-transform duration-300 hover:scale-[1.04] hover:border-[#E5B45C] cursor-pointer"
        >
          Shop Now
        </button>
      </div>
    </section>
  );
};
