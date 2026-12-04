import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { PRODUCTS, ProductCategory } from '../data/products';
import { StarburstCacaoIcon } from '../components/ui/BrandVisuals';
import { ScallopDivider } from '../components/ui/ScallopDivider';
import { FlavourGrid } from '../components/landing/FlavourGrid';
import { OvalButton } from '../components/ui/OvalButton';
import { RivetCard } from '../components/ui/RivetCard';
import { FooterSection } from '../components/layout/FooterSection';

type FilterTab = 'ALL' | ProductCategory;

const FILTER_TABS: FilterTab[] = [
  'ALL',
  'DARK 70%+',
  'INCLUSIONS',
  'LIMITED BATCH',
];

export const ShopPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const gridHostRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    if (activeTab === 'ALL') return PRODUCTS;
    return PRODUCTS.filter((p) => p.categories.includes(activeTab));
  }, [activeTab]);

  useEffect(() => {
    const host = gridHostRef.current;
    if (!host) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const cards = host.querySelectorAll('.flavour-card');
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
        }
      );
    }, host);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <main className="min-h-screen bg-[#24130D] text-[#F5E7D9]">
      <section className="px-6 pt-32 pb-12 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <StarburstCacaoIcon className="h-8 w-8" color="#E5C470" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E5C470]">
                  STONE-GROUND COLLECTION
                </span>
              </div>
              <h1 className="mt-3 font-display text-6xl sm:text-8xl leading-[0.88]">
                ALL BARS.
              </h1>
            </div>

            <div
              role="tablist"
              aria-label="Filter chocolate bars by category"
              className="flex flex-wrap gap-2.5"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = tab === activeTab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full border px-4 py-2 font-mono-tech text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'border-[#E5C470] bg-[#E5C470] text-[#241712] scale-[1.03]'
                        : 'border-[#F5ECE2]/25 bg-transparent text-[#F5ECE2] hover:border-[#E5C470]/60'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10">
        <div ref={gridHostRef} className="mx-auto max-w-7xl">
          <FlavourGrid products={filteredProducts} theme="dark-surface" />
        </div>
      </section>

      <ScallopDivider fill="#EFE1D1" bg="#24130D" direction="up" />

      <section className="bg-[#EFE1D1] px-6 py-20 sm:px-10 text-[#24130D]">
        <div className="mx-auto max-w-5xl">
          <RivetCard
            bgColorClass="bg-[#E5C470]"
            borderColorClass="border-[#241712]"
            rivetColor="#241712"
            className="flex flex-col items-start justify-between gap-8 p-8 sm:flex-row sm:items-center sm:p-12"
          >
            <div>
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em]">
                SAVE 15% ON BUNDLES
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-6xl">
                MIX YOUR OWN 4 OR 6 BAR FLIGHT.
              </h2>
            </div>
            <OvalButton
              label="Build Your Box"
              to="/tasting-flight"
              variant="espresso-fill"
              size="lg"
              className="shrink-0"
            />
          </RivetCard>
        </div>
      </section>

      <FooterSection />
    </main>
  );
};
