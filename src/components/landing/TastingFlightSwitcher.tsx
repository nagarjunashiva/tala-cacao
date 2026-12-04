import React, { useState } from 'react';
import { FLAGSHIP_PRODUCTS } from '../../data/products';
import { BRAND_CONFIG } from '../../config/brand';
import { RivetCard } from '../ui/RivetCard';
import { OvalButton } from '../ui/OvalButton';
import { InteractiveBarCanvas } from '../../three/InteractiveBarCanvas';
import { useAppNavigation } from '../../context/NavigationContext';

/**
 * Two-Panel Rivet-Corner Tasting Box Switcher.
 * Left: Tempered Gold (#E5C470) editorial craft offer.
 * Right: Color-morphing 3D stage cycling Deep Espresso -> Olive Pistachio -> Berry Terracotta.
 */
export const TastingFlightSwitcher: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [pulsingDir, setPulsingDir] = useState<'prev' | 'next' | null>(null);
  const { navigateWithCurtain } = useAppNavigation();

  const currentProduct =
    FLAGSHIP_PRODUCTS[activeIdx] ?? FLAGSHIP_PRODUCTS[0];

  const handleCycle = (dir: 'prev' | 'next') => {
    setPulsingDir(dir);
    setSpinTrigger((v) => v + 1);
    setActiveIdx((prev) => {
      if (dir === 'next') return (prev + 1) % FLAGSHIP_PRODUCTS.length;
      return (prev - 1 + FLAGSHIP_PRODUCTS.length) % FLAGSHIP_PRODUCTS.length;
    });
    window.setTimeout(() => setPulsingDir(null), 360);
  };

  return (
    <section className="bg-[#EFE1D1] px-6 py-12 sm:px-10 sm:py-24 text-[#24130D]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-2">
        <RivetCard
          bgColorClass="bg-[#DFAC5D]"
          borderColorClass="border-[#24130D]"
          rivetColor="#24130D"
          className="flex min-h-[500px] sm:min-h-[560px] flex-col justify-between p-8 sm:p-12"
        >
          <div>
            <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#241712]/80">
              STRAIGHT FROM THE ROASTERY
            </span>
            <h2 className="mt-4 font-display text-5xl sm:text-7xl leading-[0.9] text-[#241712]">
              THE TASTING FLIGHT.
            </h2>
            <p className="mt-6 max-w-md font-body text-base sm:text-lg leading-relaxed text-[#241712]/85">
              Tempered in small batches and stone-ground slow. Pick four or six
              bars from {BRAND_CONFIG.batchNumber.toLowerCase()} and save 15% on
              your custom box.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <OvalButton
              label="Build Your Box"
              to="/tasting-flight"
              variant="espresso-fill"
              size="lg"
            />
            <OvalButton
              label="Explore Bars"
              to="/shop"
              variant="ink"
              size="lg"
            />
          </div>
        </RivetCard>

        <RivetCard
          borderColorClass="border-[#241712]"
          bgColorClass=""
          rivetColor="#E5C470"
          style={{ backgroundColor: currentProduct.colors.switcherBg }}
          className="relative flex min-h-[500px] sm:min-h-[560px] flex-col justify-between overflow-hidden p-8 sm:p-10 text-[#F5ECE2] transition-colors duration-700"
        >
          <div className="relative z-10 text-center">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#E5C470]">
              {currentProduct.origin} · {currentProduct.cacaoPercent}% CACAO
            </p>
            <h3
              key={currentProduct.id}
              className="mt-2 font-display text-3xl sm:text-4xl tracking-tight text-[#F5ECE2] transition-opacity duration-300"
            >
              {currentProduct.title}
            </h3>
          </div>

          <div className="relative z-10 my-2 flex flex-1 items-center justify-center">
            <button
              type="button"
              onClick={() => handleCycle('prev')}
              aria-label="Previous chocolate bar"
              className={`z-20 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-lg transition-all duration-300 cursor-pointer ${
                pulsingDir === 'prev'
                  ? 'scale-110 border-[#E5C470] bg-[#E5C470] text-[#241712]'
                  : 'border-[#F5ECE2]/45 bg-[#241712]/35 text-[#F5ECE2] hover:border-[#E5C470] hover:bg-[#E5C470] hover:text-[#241712]'
              }`}
            >
              ←
            </button>

            <div
              onClick={() =>
                navigateWithCurtain(`/product/${currentProduct.slug}`)
              }
              className="h-[320px] sm:h-[360px] flex-1 cursor-pointer"
              title={`Inspect ${currentProduct.title}`}
            >
              <InteractiveBarCanvas
                product={currentProduct}
                spinTrigger={spinTrigger}
                scale={1.15}
              />
            </div>

            <button
              type="button"
              onClick={() => handleCycle('next')}
              aria-label="Next chocolate bar"
              className={`z-20 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-lg transition-all duration-300 cursor-pointer ${
                pulsingDir === 'next'
                  ? 'scale-110 border-[#E5C470] bg-[#E5C470] text-[#241712]'
                  : 'border-[#F5ECE2]/45 bg-[#241712]/35 text-[#F5ECE2] hover:border-[#E5C470] hover:bg-[#E5C470] hover:text-[#241712]'
              }`}
            >
              →
            </button>
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {FLAGSHIP_PRODUCTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Select ${p.title}`}
                  onClick={() => {
                    if (idx !== activeIdx) {
                      setSpinTrigger((v) => v + 1);
                      setActiveIdx(idx);
                    }
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIdx
                      ? 'w-8 bg-[#E5C470]'
                      : 'w-2.5 bg-[#F5ECE2]/35 hover:bg-[#F5ECE2]/70'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                navigateWithCurtain(`/product/${currentProduct.slug}`)
              }
              className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E5C470] hover:underline cursor-pointer"
            >
              VIEW SPEC · {BRAND_CONFIG.currencySymbol}
              {currentProduct.price} →
            </button>
          </div>
        </RivetCard>
      </div>
    </section>
  );
};
