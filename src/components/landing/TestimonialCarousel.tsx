import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { LANDING_TESTIMONIALS } from '../../data/products';
import { RivetCard } from '../ui/RivetCard';

/**
 * Rivet-Corner Testimonial Carousel ("TASTERS SAY!")
 * Supports left/right circular controls and horizontal pointer drag.
 */
export const TestimonialCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<number | null>(null);

  const maxIndex = Math.max(0, LANDING_TESTIMONIALS.length - 1);

  const slideTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(maxIndex, nextIdx));
    setIndex(clamped);
    if (!trackRef.current) return;

    const cards = trackRef.current.children;
    const targetCard = cards[clamped] as HTMLElement | undefined;
    if (!targetCard) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    gsap.to(trackRef.current, {
      x: -targetCard.offsetLeft,
      duration: prefersReduced ? 0.05 : 0.65,
      ease: 'power3.out',
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    const delta = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (delta < -45) {
      slideTo(index + 1);
    } else if (delta > 45) {
      slideTo(index - 1);
    }
  };

  return (
    <section className="overflow-hidden bg-[#EFE1D1] px-6 py-16 sm:px-10 sm:py-24 text-[#24130D]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#A84332]">
              WORD FROM THE TABLE
            </span>
            <h2 className="mt-1 font-display text-5xl sm:text-7xl">
              TASTERS SAY!
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => slideTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#241712] text-lg text-[#F5ECE2] transition-all hover:bg-[#E5C470] hover:text-[#241712] disabled:opacity-35 cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => slideTo(index + 1)}
              disabled={index >= maxIndex}
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#241712] text-lg text-[#F5ECE2] transition-all hover:bg-[#E5C470] hover:text-[#241712] disabled:opacity-35 cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="cursor-grab active:cursor-grabbing select-none overflow-visible"
        >
          <div ref={trackRef} className="flex gap-6 will-change-transform">
            {LANDING_TESTIMONIALS.map((t) => (
              <RivetCard
                key={t.id}
                className="flex w-[84vw] sm:w-[400px] shrink-0 flex-col justify-between p-8 transition-colors hover:bg-white/60"
                borderColorClass="border-[#24130D]/25"
                bgColorClass="bg-[#E5CEB8]"
                rivetColor="#24130D"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-display text-6xl leading-none text-[#E5C470]"
                  >
                    &ldquo;
                  </span>
                  <h3 className="mt-2 font-display text-4xl sm:text-[2.6rem] leading-[0.95] text-[#241712]">
                    {t.quote}
                  </h3>
                  <p className="mt-4 font-body text-sm leading-relaxed text-[#241712]/75">
                    {t.detail}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#241712]/15 pt-4">
                  <p className="font-mono-tech text-xs font-bold text-[#241712]">
                    {t.barName}
                  </p>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A84332]">
                    {t.city}
                  </span>
                </div>
              </RivetCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
