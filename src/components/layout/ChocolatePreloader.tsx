import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND_CONFIG } from '../../config/brand';
import { useSmoothScroll } from '../../context/SmoothScrollContext';

/**
 * Chocolate-themed animated preloader native to TĀLA CACAO:
 * - Animated gold outline chocolate tablet drawing in
 * - Glossy undulating molten ganache wave filling bottom -> top with top pour stream
 * - Live temper phase telemetry (45°C Melt -> 27°C Cool -> 31.5°C Beta-V Snap Ready)
 * - Sweeps upward via a sculpted molten dark-chocolate drip curtain into the Hero
 */
export const ChocolatePreloader: React.FC = () => {
  const [done, setDone] = useState(false);
  const [digits, setDigits] = useState<[number, number, number]>([0, 0, 0]);

  const { acquireScrollLock, releaseScrollLock } = useSmoothScroll();

  const curtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const fillGroupRef = useRef<HTMLDivElement>(null);
  const wavePathRef = useRef<SVGPathElement>(null);
  const streamRef = useRef<SVGPathElement>(null);
  const gleamRef = useRef<HTMLDivElement>(null);
  const phaseLabelRef = useRef<HTMLSpanElement>(null);
  const tempLabelRef = useRef<HTMLSpanElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    acquireScrollLock('preloader');

    if (prefersReduced) {
      setDigits([1, 0, 0]);
      if (fillGroupRef.current) {
        fillGroupRef.current.style.clipPath = 'inset(0% 0 0 0)';
      }
      const timer = window.setTimeout(() => {
        setDone(true);
        releaseScrollLock('preloader');
      }, 240);
      return () => {
        window.clearTimeout(timer);
        releaseScrollLock('preloader');
      };
    }

    const ctx = gsap.context(() => {
      const state = { pct: 0, wavePhase: 0 };

      // Continuous subtle sinusoidal ripple on molten surface synced inside GSAP
      const waveTween = gsap.to(state, {
        wavePhase: Math.PI * 6,
        duration: 2.2,
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          if (!wavePathRef.current) return;
          const ph = state.wavePhase;
          const y1 = 10 + Math.sin(ph) * 6;
          const y2 = 10 + Math.cos(ph + 1.2) * 6;
          const y3 = 10 + Math.sin(ph + 2.4) * 6;
          wavePathRef.current.setAttribute(
            'd',
            `M0,${y1} Q45,${y2 - 8} 90,${y2} T180,${y3} T270,${y1} L270,320 L0,320 Z`
          );
        },
      });

      const tl = gsap.timeline({
        onComplete: () => {
          waveTween.kill();
          setDone(true);
          releaseScrollLock('preloader');
        },
      });

      // 1. Entrance of central tablet badge + pour stream drop
      tl.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.94, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out' }
      )
        .fromTo(
          streamRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.35, ease: 'power2.out' },
          '-=0.2'
        )
        // 2. Smooth 0 -> 100% molten fill + rolling odometer + temper curve readout
        .to(
          state,
          {
            pct: 100,
            duration: 1.55,
            ease: 'power2.inOut',
            onUpdate: () => {
              const p = Math.min(100, Math.round(state.pct));
              const h = Math.floor(p / 100);
              const t = Math.floor((p % 100) / 10);
              const o = p % 10;
              setDigits([h, t, o]);

              if (fillGroupRef.current) {
                fillGroupRef.current.style.clipPath = `inset(${100 - p}% 0 0 0)`;
              }
              if (progressLineRef.current) {
                progressLineRef.current.style.width = `${p}%`;
              }
              if (phaseLabelRef.current && tempLabelRef.current) {
                if (p < 35) {
                  phaseLabelRef.current.textContent = 'MELTING CACAO LIQUOR';
                  tempLabelRef.current.textContent = `${(38 + p * 0.2).toFixed(1)}°C`;
                } else if (p < 75) {
                  phaseLabelRef.current.textContent = 'GRANITE CONCHE & COOL';
                  tempLabelRef.current.textContent = `${(45 - (p - 35) * 0.45).toFixed(1)}°C`;
                } else {
                  phaseLabelRef.current.textContent = 'BETA-V TEMPER · SNAP READY';
                  tempLabelRef.current.textContent = '31.5°C';
                }
              }
            },
          },
          '-=0.15'
        )
        // 3. Retract pour stream & sweep golden satin gleam across filled tablet
        .to(streamRef.current, {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 0.25,
          ease: 'power2.in',
        })
        .fromTo(
          gleamRef.current,
          { xPercent: -120, opacity: 0 },
          {
            xPercent: 180,
            opacity: 0.65,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          '-=0.15'
        )
        // 4. Snappy upward wipe with sculpted molten chocolate drip edge
        .to(
          curtainRef.current,
          {
            yPercent: -116,
            duration: 0.78,
            ease: 'expo.inOut',
          },
          '+=0.08'
        );
    });

    return () => {
      ctx.revert();
      releaseScrollLock('preloader');
    };
  }, [acquireScrollLock, releaseScrollLock]);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      role="status"
      aria-label="Loading Tala Cacao storefront"
      className="fixed inset-0 z-[150] flex flex-col justify-between bg-[#1A0D09] px-6 py-7 text-[#F5E7D9] sm:px-10 sm:py-9 select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #34180F 0%, #1A0D09 62%, #110705 100%)',
      }}
    >
      {/* Subtle Top Batch Metadata */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#E5B45C] animate-pulse" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#E5B45C]">
            {BRAND_CONFIG.name} · {BRAND_CONFIG.batchNumber}
          </span>
        </div>
        <span className="hidden sm:inline font-mono-tech text-[11px] tracking-[0.2em] text-[#F5E7D9]/55">
          SINGLE-ESTATE BEAN TO BAR
        </span>
      </div>

      {/* Centerpiece: Pouring Molten Chocolate into Embossed Chocolate Bar Frame */}
      <div
        ref={contentRef}
        className="relative mx-auto flex flex-col items-center justify-center"
      >
        <div className="relative h-64 w-52 sm:h-72 sm:w-56">
          {/* Top Slender Tempering Pour Stream */}
          <svg
            viewBox="0 0 220 280"
            className="pointer-events-none absolute -top-20 left-0 h-[350px] w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              ref={streamRef}
              d="M104,-60 C106,10 103,45 105,82 L115,82 C117,45 114,10 116,-60 Z"
              fill="url(#tala-pour-grad)"
            />
            <defs>
              <linearGradient id="tala-pour-grad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#3B1A10" />
                <stop offset="45%" stopColor="#85452D" />
                <stop offset="80%" stopColor="#562516" />
                <stop offset="100%" stopColor="#2A1109" />
              </linearGradient>
            </defs>
          </svg>

          {/* Chocolate Tablet Rounded Frame + Copper Foil Square Grid */}
          <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#E5B45C]/55 bg-[#24120C] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            {/* Background Engraved Grid Outline */}
            <div className="absolute inset-3 grid grid-cols-2 grid-rows-3 gap-2.5 opacity-45">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center rounded-lg border border-[#E5B45C]/45"
                >
                  <div className="h-3 w-3 rotate-45 border border-[#E5B45C]/40" />
                </div>
              ))}
            </div>

            {/* Molten Chocolate Fill Masked Bottom -> Top */}
            <div
              ref={fillGroupRef}
              style={{ clipPath: 'inset(100% 0 0 0)' }}
              className="absolute inset-0 will-change-[clip-path]"
            >
              <svg
                viewBox="0 0 270 320"
                preserveAspectRatio="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="tala-ganache-fill"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#6D3724" />
                    <stop offset="50%" stopColor="#4A2115" />
                    <stop offset="100%" stopColor="#2B110A" />
                  </linearGradient>
                </defs>
                <path
                  ref={wavePathRef}
                  d="M0,10 Q45,2 90,10 T180,10 T270,10 L270,320 L0,320 Z"
                  fill="url(#tala-ganache-fill)"
                />
              </svg>

              {/* Embossed Filled Squares & Copper Center Crest */}
              <div className="absolute inset-3 grid grid-cols-2 grid-rows-3 gap-2.5">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-center rounded-lg border border-[#E5B45C]/55 bg-gradient-to-br from-[#6A3523]/75 to-[#2B120B]/85 shadow-inner"
                  >
                    <div className="h-3.5 w-3.5 rotate-45 border border-[#E5B45C]/70 bg-[#E5B45C]/15" />
                  </div>
                ))}
              </div>
            </div>

            {/* Diagonal Satin Sheen Gleam at 100% */}
            <div
              ref={gleamRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5E7D9]/45 to-transparent"
            />
          </div>
        </div>

        {/* Dynamic Tempering Phase Caption */}
        <div className="mt-7 text-center">
          <p className="font-luxury-serif text-xl sm:text-2xl italic text-[#F5E7D9]/90">
            Pouring Batch {BRAND_CONFIG.batchNumber}
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-3 font-mono-tech text-[11px] tracking-[0.2em] text-[#E5B45C]">
            <span ref={phaseLabelRef}>MELTING CACAO LIQUOR</span>
            <span>·</span>
            <span ref={tempLabelRef}>38.0°C</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Rolling Vertical Odometer (000% -> 100%) + Sleek Copper Progress Bar */}
      <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6">
        <div className="flex items-baseline font-mono-tech text-4xl sm:text-6xl font-bold text-[#E5B45C]">
          {digits.map((digit, slotIdx) => (
            <div
              key={slotIdx}
              className="relative h-[1.15em] w-[0.65em] overflow-hidden leading-[1.15em]"
            >
              <div
                className="flex flex-col transition-transform duration-150 ease-out"
                style={{ transform: `translateY(-${digit * 10}%)` }}
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <span key={num} className="block h-[1.15em] leading-[1.15em]">
                    {num}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <span className="ml-1 text-xl sm:text-2xl text-[#E5B45C]/80">%</span>
        </div>

        <div className="hidden sm:block w-56 pb-2">
          <div className="h-[2px] w-full overflow-hidden bg-[#F5E7D9]/15">
            <div
              ref={progressLineRef}
              style={{ width: '0%' }}
              className="h-full bg-[#E5B45C]"
            />
          </div>
        </div>
      </div>

      {/* Sculpted Molten Dark-Chocolate Drip Curtain Bottom Edge */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-0 h-20 w-full sm:-bottom-24 sm:h-24"
      >
        <path
          d="M0,0 L1440,0 L1440,36 C1380,36 1350,110 1295,110 C1240,110 1220,38 1155,38 C1090,38 1065,94 1005,94 C945,94 920,32 855,32 C780,32 750,115 690,115 C630,115 605,36 535,36 C465,36 440,98 380,98 C320,98 295,34 225,34 C155,34 128,108 72,108 C24,108 12,44 0,40 Z"
          fill="#1A0D09"
        />
      </svg>
    </div>
  );
};
