import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OvalButton } from '../ui/OvalButton';
import { SlicedPodOutlineDoodle } from '../ui/BrandVisuals';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial Craft & Lifestyle Collage on Warm Almond Parchment (#F5ECE2)
 * Three overlapping tilted cream-bordered photos with staggered vertical scroll parallax.
 */
export const CraftCollageSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const photos = el.querySelectorAll<HTMLElement>('.collage-polaroid');
      const speeds = [-42, 24, -68];

      photos.forEach((photo, idx) => {
        gsap.to(photo, {
          y: speeds[idx] ?? -30,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EFE1D1] px-6 py-20 sm:px-10 sm:py-32 text-[#24130D]"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="mx-auto max-w-5xl text-center font-display text-5xl sm:text-7xl md:text-8xl leading-[0.92]">
          YOU DESERVE THE BEST IN EVERY BITE.
        </h2>

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <SlicedPodOutlineDoodle
              className="pointer-events-none absolute -top-16 -left-10 h-52 w-40 opacity-60"
              color="#A84332"
            />
            <div className="relative z-10 max-w-md space-y-6">
              <span className="inline-block font-mono-tech text-xs uppercase tracking-[0.22em] text-[#A84332]">
                ZERO EMULSIFIERS · PURE CACAO BUTTER
              </span>
              <p className="font-body text-base sm:text-lg leading-relaxed text-[#241712]/80">
                Most industrial chocolate hides mediocre beans behind cheap soy
                lecithin, bulk palm fats, and heavy vanilla. We roast estate
                Indian cacao low and slow, then stone-grind for up to 56 hours
                until every single square delivers a glassy, clean snap.
              </p>
              <div className="pt-2">
                <OvalButton label="Get Your Bar" to="/shop" size="lg" />
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative mx-auto grid max-w-xl grid-cols-12 items-center gap-4 py-6 sm:py-10">
              <figure className="collage-polaroid col-span-7 sm:col-span-6 -rotate-6 rounded-[22px] border-[6px] border-[#FFFBF5] bg-[#FFFBF5] shadow-xl transition-transform duration-500 hover:z-30 hover:scale-[1.03]">
                <div className="aspect-[4/5] overflow-hidden rounded-[14px]">
                  <img
                    src="/images/cacao-harvest.jpg"
                    alt="Freshly harvested golden and red cacao pods in bamboo basket"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="pt-2.5 text-center font-script text-lg text-[#241712]">
                  01 · Estate Harvest, Idukki
                </figcaption>
              </figure>

              <figure className="collage-polaroid z-10 col-span-7 col-start-6 -mt-20 sm:-mt-12 rotate-2 rounded-[22px] border-[6px] border-[#FFFBF5] bg-[#FFFBF5] shadow-2xl transition-transform duration-500 hover:z-30 hover:scale-[1.03]">
                <div className="aspect-[4/5] overflow-hidden rounded-[14px]">
                  <img
                    src="/images/molten-tempering.jpg"
                    alt="Glossy tempered dark chocolate ribbons on marble slab"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="pt-2.5 text-center font-script text-lg text-[#241712]">
                  02 · Tempered at 31.5°C
                </figcaption>
              </figure>

              <figure className="collage-polaroid z-20 col-span-8 col-start-3 -mt-12 -rotate-4 rounded-[22px] border-[6px] border-[#FFFBF5] bg-[#FFFBF5] shadow-2xl transition-transform duration-500 hover:z-30 hover:scale-[1.03]">
                <div className="aspect-[16/11] overflow-hidden rounded-[14px]">
                  <img
                    src="/images/hand-snap-bar.jpg"
                    alt="Hands snapping a dark craft chocolate bar on parchment"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="pt-2.5 text-center font-script text-lg text-[#241712]">
                  03 · Glass-Clean Snap
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
