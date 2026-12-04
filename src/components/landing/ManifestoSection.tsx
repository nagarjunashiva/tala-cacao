import React, { useEffect, useState } from 'react';
import {
  CacaoSmileyDoodle,
  HandDrawnArrow,
  SlicedPodOutlineDoodle,
} from '../ui/BrandVisuals';

const CYCLING_WORDS = ['RICH', 'VELVETY', 'CLEAN'];

/**
 * Word-Flipping Manifesto on Deep Roasted Cacao (#241712)
 * Features faint line-art doodles, tilted handwritten script callout,
 * and a highlighted manifesto slot cycling vertically every 2.2s.
 */
export const ManifestoSection: React.FC = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_WORDS.length);
    }, 2200);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#24130D] px-6 py-24 sm:px-10 sm:py-32 text-[#F5E7D9]">
      <CacaoSmileyDoodle className="pointer-events-none absolute bottom-10 left-6 sm:bottom-16 sm:left-16 h-24 w-20 sm:h-32 sm:w-28 -rotate-12" />
      <SlicedPodOutlineDoodle className="pointer-events-none absolute top-14 right-4 sm:top-20 sm:right-14 h-36 w-28 sm:h-48 sm:w-36 rotate-12" />

      <div className="mx-auto mb-10 flex max-w-5xl justify-end">
        <div className="flex items-center gap-3 -rotate-3">
          <HandDrawnArrow
            className="h-12 w-20 rotate-[190deg] opacity-70"
            color="#E5C470"
          />
          <p className="font-script text-xl sm:text-2xl text-[#E5C470] max-w-[200px] leading-tight">
            That&apos;s Why People Crave Every Bite!
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-6 font-mono-tech text-xs uppercase tracking-[0.26em] text-[#E5C470]/75">
          SINGLE-ORIGIN PHILOSOPHY
        </p>

        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-[#F5ECE2]">
          PURE BEAN-TO-BAR. STONE-GROUND SLOW, DEEPLY{' '}
          <span className="relative inline-block overflow-hidden rounded-2xl border-2 border-[#E5C470] bg-[#E5C470] px-4 py-1 text-[#241712] align-baseline">
            <span className="invisible font-display">VELVETY</span>
            <span
              className="absolute inset-0 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateY(-${wordIndex * 100}%)` }}
            >
              {CYCLING_WORDS.map((word) => (
                <span
                  key={word}
                  className="flex h-full w-full shrink-0 items-center justify-center font-display"
                >
                  {word}
                </span>
              ))}
            </span>
          </span>
          , FROM POD TO SNAP.
        </h2>
      </div>
    </section>
  );
};
