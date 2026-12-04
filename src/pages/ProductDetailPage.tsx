import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_CONFIG } from '../config/brand';
import {
  getProductBySlug,
  PACK_OPTIONS,
  PackOption,
  PRODUCTS,
} from '../data/products';
import { getUnitPriceForBar, useCart } from '../context/CartContext';
import { InteractiveBarCanvas } from '../three/InteractiveBarCanvas';
import { OvalButton } from '../components/ui/OvalButton';
import { RivetCard } from '../components/ui/RivetCard';
import { ScallopDivider } from '../components/ui/ScallopDivider';
import { FlavourGrid } from '../components/landing/FlavourGrid';
import { FooterSection } from '../components/layout/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');
  const [selectedPack, setSelectedPack] = useState<PackOption['id']>('single');
  const { addBar } = useCart();

  const metersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setViewSide('front');
    setSelectedPack('single');
  }, [product.id]);

  useEffect(() => {
    const container = metersRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const bars = container.querySelectorAll<HTMLElement>('.meter-fill');
    if (prefersReduced) {
      bars.forEach((b) => {
        b.style.width = `${b.dataset.value ?? 0}%`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      bars.forEach((bar) => {
        const val = Number(bar.dataset.value ?? 0);
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${val}%`,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [product.id]);

  const unitPrice = getUnitPriceForBar(product, selectedPack);
  const pairingProducts = product.pairings
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const meters = [
    { label: 'BITTERNESS', value: product.tastingMeters.bitterness },
    { label: 'FRUITINESS', value: product.tastingMeters.fruitiness },
    { label: 'ROAST', value: product.tastingMeters.roast },
    { label: 'CREAMINESS', value: product.tastingMeters.creaminess },
  ];

  return (
    <main className="bg-[#EFE1D1] text-[#24130D]">
      <section className="grid grid-cols-1 lg:grid-cols-12">
        <div
          style={{ backgroundColor: product.colors.cardHoverBg }}
          className="relative flex min-h-[540px] flex-col justify-between px-6 pt-28 pb-10 text-[#F5ECE2] lg:sticky lg:top-0 lg:col-span-6 lg:h-screen transition-colors duration-500"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#F5ECE2]/30 bg-[#241712]/35 px-3.5 py-1 font-mono-tech text-[11px] tracking-widest">
              DRAG TO SPIN 360°
            </span>

            <div className="flex rounded-full border border-[#F5ECE2]/35 bg-[#241712]/40 p-1">
              <button
                type="button"
                onClick={() => setViewSide('front')}
                className={`rounded-full px-3.5 py-1 font-mono-tech text-[11px] font-bold transition-colors cursor-pointer ${
                  viewSide === 'front'
                    ? 'bg-[#E5C470] text-[#241712]'
                    : 'text-[#F5ECE2]/80 hover:text-[#F5ECE2]'
                }`}
              >
                FRONT WRAPPER
              </button>
              <button
                type="button"
                onClick={() => setViewSide('back')}
                className={`rounded-full px-3.5 py-1 font-mono-tech text-[11px] font-bold transition-colors cursor-pointer ${
                  viewSide === 'back'
                    ? 'bg-[#E5C470] text-[#241712]'
                    : 'text-[#F5ECE2]/80 hover:text-[#F5ECE2]'
                }`}
              >
                BACK INGREDIENTS
              </button>
            </div>
          </div>

          <div className="my-4 h-[380px] sm:h-[460px] w-full flex-1">
            <InteractiveBarCanvas
              product={product}
              dragEnabled
              showBack={viewSide === 'back'}
              scale={1.22}
            />
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#F5ECE2]/80">
            <span>{product.batchStamp}</span>
            <span>TEMPER: 31.5°C</span>
          </div>
        </div>

        <div className="px-6 pt-12 pb-20 sm:px-12 lg:col-span-6 lg:pt-32">
          <div className="mx-auto max-w-xl">
            <span className="inline-block rounded-full border border-[#241712]/25 bg-[#EFE4D7] px-3.5 py-1 font-mono-tech text-xs font-bold tracking-[0.18em] text-[#A84332]">
              {product.origin} · {product.cacaoPercent}% CACAO ·{' '}
              {product.weightGrams}G
            </span>

            <h1 className="mt-4 font-display text-5xl sm:text-7xl leading-[0.9] text-[#241712]">
              {product.title}
            </h1>

            <p className="mt-4 font-script text-2xl text-[#A84332]">
              {product.shortNotes.join(' · ')}
            </p>

            <p className="mt-4 font-body text-base sm:text-lg leading-relaxed text-[#241712]/80">
              {product.description}
            </p>

            <div className="mt-8">
              <p className="mb-3 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#241712]/70">
                SELECT PACK SIZE
              </p>
              <div className="grid grid-cols-3 gap-3">
                {PACK_OPTIONS.map((pack) => {
                  const isSel = pack.id === selectedPack;
                  const priceForPack = getUnitPriceForBar(product, pack.id);
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedPack(pack.id)}
                      className={`rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                        isSel
                          ? 'border-[#241712] bg-[#E5C470] shadow-md'
                          : 'border-[#241712]/20 bg-[#EFE4D7]/60 hover:border-[#241712]/60'
                      }`}
                    >
                      <span className="block font-condensed text-lg font-bold uppercase">
                        {pack.label}
                      </span>
                      <span className="mt-1 block font-mono-tech text-xs font-bold">
                        {BRAND_CONFIG.currencySymbol}
                        {priceForPack}
                      </span>
                      {pack.discountPercent > 0 && (
                        <span className="mt-1 inline-block rounded-full bg-[#241712] px-2 py-0.5 font-mono-tech text-[9px] text-[#E5C470]">
                          SAVE {pack.discountPercent}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <OvalButton
                label={`Add to Bag · ${BRAND_CONFIG.currencySymbol}${unitPrice}`}
                variant="espresso-fill"
                size="lg"
                onClick={() => addBar(product, selectedPack, 1)}
              />
              <span className="font-mono-tech text-xs text-[#6B7E58] font-bold">
                IN STOCK · COLD-PACK SHIPPED
              </span>
            </div>

            <div
              ref={metersRef}
              className="mt-12 rounded-3xl border border-[#241712]/15 bg-[#EFE4D7]/70 p-6"
            >
              <p className="mb-4 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[#A84332]">
                TASTING PROFILE
              </p>
              <div className="space-y-4">
                {meters.map((m) => (
                  <div key={m.label}>
                    <div className="mb-1.5 flex justify-between font-mono-tech text-xs font-bold">
                      <span>{m.label}</span>
                      <span>{m.value}/100</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#241712]/15">
                      <div
                        data-value={m.value}
                        style={{ width: '0%' }}
                        className="meter-fill h-full rounded-full bg-[#241712]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#241712]/15 pt-6 font-mono-tech text-xs">
              <div>
                <span className="block text-[#241712]/55">REGION</span>
                <span className="font-bold">{product.region}</span>
              </div>
              <div>
                <span className="block text-[#241712]/55">STONE CONCHE</span>
                <span className="font-bold">{product.concheHours} HOURS</span>
              </div>
              <div className="col-span-2">
                <span className="block text-[#241712]/55">INGREDIENTS</span>
                <span className="font-body text-sm font-medium text-[#241712]/85">
                  {product.ingredients}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScallopDivider fill="#24130D" bg="#EFE1D1" direction="up" />

      <section className="bg-[#24130D] px-6 py-20 sm:px-10 text-[#F5E7D9]">
        <div className="mx-auto max-w-7xl">
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E5C470]">
            HOW TO TASTE
          </span>
          <h2 className="mt-2 font-display text-5xl sm:text-7xl">
            THE 3-STEP TASTING RITUAL.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {product.ritualSteps.map((step) => (
              <RivetCard
                key={step.step}
                bgColorClass="bg-[#2F1E18]"
                borderColorClass="border-[#E5C470]/35"
                rivetColor="#E5C470"
                className="p-8"
              >
                <span className="font-mono-tech text-sm font-bold text-[#E5C470]">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-3xl">{step.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#F5ECE2]/80">
                  {step.detail}
                </p>
              </RivetCard>
            ))}
          </div>
        </div>
      </section>

      <ScallopDivider fill="#EFE1D1" bg="#24130D" direction="up" />

      <section className="bg-[#EFE1D1] px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-4xl sm:text-6xl">
            NOTES ON {product.shortTitle}.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {product.reviews.map((rev) => (
              <RivetCard
                key={rev.id}
                bgColorClass="bg-[#EFE4D7]"
                borderColorClass="border-[#241712]/25"
                rivetColor="#241712"
                className="p-8"
              >
                <span className="font-display text-5xl leading-none text-[#E5C470]">
                  &ldquo;
                </span>
                <h3 className="font-display text-3xl">{rev.quote}</h3>
                <p className="mt-3 font-body text-sm text-[#241712]/80">
                  {rev.detail}
                </p>
                <p className="mt-5 font-mono-tech text-xs font-bold text-[#A84332]">
                  {rev.role}
                </p>
              </RivetCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EFE1D1] px-6 py-12 sm:px-10 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#A84332]">
                COMPLETE THE TABLE
              </span>
              <h2 className="mt-1 font-display text-4xl sm:text-6xl">
                PAIR IT WITH.
              </h2>
            </div>
            <OvalButton label="All Bars" to="/shop" />
          </div>

          <FlavourGrid products={pairingProducts} theme="light-surface" />
        </div>
      </section>

      <FooterSection />
    </main>
  );
};
