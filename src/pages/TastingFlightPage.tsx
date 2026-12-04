import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND_CONFIG } from '../config/brand';
import { PRODUCTS, ChocolateBarProduct } from '../data/products';
import { getFlightBoxPrice, useCart } from '../context/CartContext';
import { RivetCard } from '../components/ui/RivetCard';
import { OvalButton } from '../components/ui/OvalButton';
import { FooterSection } from '../components/layout/FooterSection';

export const TastingFlightPage: React.FC = () => {
  const [slotCount, setSlotCount] = useState<4 | 6>(4);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    PRODUCTS[0].id,
    PRODUCTS[1].id,
  ]);
  const [giftNote, setGiftNote] = useState('');
  const { addFlightBox } = useCart();

  const slotsContainerRef = useRef<HTMLDivElement>(null);

  const handleSlotCountChange = (count: 4 | 6) => {
    setSlotCount(count);
    setSelectedIds((prev) => prev.slice(0, count));
  };

  const handleAddBarToSlot = (product: ChocolateBarProduct) => {
    if (selectedIds.length >= slotCount) return;
    const nextIdx = selectedIds.length;
    setSelectedIds((prev) => [...prev, product.id]);

    requestAnimationFrame(() => {
      const slotEl = slotsContainerRef.current?.querySelector(
        `[data-slot-idx="${nextIdx}"]`
      );
      if (slotEl) {
        gsap.fromTo(
          slotEl,
          { scale: 0.65, y: -22, opacity: 0.4 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'back.out(1.9)',
          }
        );
      }
    });
  };

  const handleRemoveSlot = (idx: number) => {
    setSelectedIds((prev) => prev.filter((_, i) => i !== idx));
  };

  const isComplete = selectedIds.length === slotCount;
  const pricing = getFlightBoxPrice(selectedIds);
  const remaining = slotCount - selectedIds.length;

  return (
    <main className="min-h-screen bg-[#EFE1D1] text-[#24130D]">
      <section className="px-6 pt-32 pb-20 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#A84332]">
                BUILD YOUR TASTING FLIGHT · SAVE 15%
              </span>
              <h1 className="mt-2 font-display text-5xl sm:text-8xl leading-[0.88]">
                CURATE YOUR BOX.
              </h1>
            </div>

            <div className="inline-flex rounded-full border-2 border-[#241712] bg-[#EFE4D7] p-1">
              {([4, 6] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => handleSlotCountChange(cnt)}
                  className={`rounded-full px-5 py-2 font-mono-tech text-xs font-bold transition-colors cursor-pointer ${
                    slotCount === cnt
                      ? 'bg-[#241712] text-[#E5C470]'
                      : 'text-[#241712] hover:bg-[#241712]/10'
                  }`}
                >
                  {cnt}-BAR BOX
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <RivetCard
              bgColorClass="bg-[#E5C470]"
              borderColorClass="border-[#241712]"
              rivetColor="#241712"
              className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#241712]/20 pb-4">
                  <span className="font-mono-tech text-xs font-bold tracking-wider">
                    GIFT BOX SLOTS ({selectedIds.length}/{slotCount})
                  </span>
                  <span className="rounded-full bg-[#241712] px-3 py-1 font-mono-tech text-[10px] font-bold text-[#E5C470]">
                    15% BUNDLE APPLIED
                  </span>
                </div>

                <div
                  ref={slotsContainerRef}
                  className={`mt-6 grid gap-4 ${
                    slotCount === 4 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {Array.from({ length: slotCount }).map((_, idx) => {
                    const barId = selectedIds[idx];
                    const bar = barId
                      ? PRODUCTS.find((p) => p.id === barId)
                      : undefined;

                    return (
                      <div
                        key={idx}
                        data-slot-idx={idx}
                        onClick={() => bar && handleRemoveSlot(idx)}
                        className={`relative flex h-44 flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition-all ${
                          bar
                            ? 'cursor-pointer border-[#241712] shadow-md hover:scale-[0.98]'
                            : 'border-dashed border-[#241712]/35 bg-[#F5ECE2]/40'
                        }`}
                        style={
                          bar
                            ? {
                                backgroundColor: bar.colors.wrapperPrimary,
                                color: bar.colors.wrapperText,
                              }
                            : undefined
                        }
                      >
                        {bar ? (
                          <>
                            <span className="absolute top-2 right-2.5 font-mono-tech text-[10px] opacity-75">
                              ✕
                            </span>
                            <span className="font-mono-tech text-xs font-bold text-[#E5C470]">
                              {bar.cacaoPercent}%
                            </span>
                            <p className="mt-1 font-display text-xl leading-tight">
                              {bar.title}
                            </p>
                            <span className="mt-2 font-mono-tech text-[10px] opacity-80">
                              Tap to swap
                            </span>
                          </>
                        ) : (
                          <span className="font-mono-tech text-xs text-[#241712]/55">
                            SLOT 0{idx + 1}
                            <br />
                            Pick a bar →
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 border-t border-[#241712]/20 pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="font-mono-tech text-xs text-[#241712]/70">
                      BUNDLE PRICE (SAVE {BRAND_CONFIG.currencySymbol}
                      {pricing.savings})
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl">
                        {BRAND_CONFIG.currencySymbol}
                        {pricing.discountedPrice}
                      </span>
                      {pricing.rawSum > 0 && (
                        <span className="font-mono-tech text-sm line-through opacity-55">
                          {BRAND_CONFIG.currencySymbol}
                          {pricing.rawSum}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <OvalButton
                  label={
                    isComplete
                      ? `Add ${slotCount}-Bar Flight to Bag`
                      : `Select ${remaining} More ${
                          remaining === 1 ? 'Bar' : 'Bars'
                        }`
                  }
                  variant="espresso-fill"
                  size="lg"
                  disabled={!isComplete}
                  className="w-full"
                  onClick={() => {
                    if (!isComplete) return;
                    addFlightBox(slotCount, selectedIds, giftNote);
                  }}
                />
              </div>
            </RivetCard>

            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl">
                  PICK FLAVOURS TO DROP IN BOX.
                </h2>
                <p className="mt-1 font-body text-sm text-[#241712]/70">
                  Duplicates are welcome. Double up on your favorites anytime.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {PRODUCTS.map((product) => {
                    const countInBox = selectedIds.filter(
                      (id) => id === product.id
                    ).length;

                    return (
                      <button
                        key={product.id}
                        type="button"
                        disabled={isComplete}
                        onClick={() => handleAddBarToSlot(product)}
                        className="group flex items-center gap-4 rounded-2xl border-2 border-[#241712]/20 bg-[#EFE4D7]/80 p-4 text-left transition-all hover:border-[#241712] hover:bg-white/75 disabled:opacity-55 cursor-pointer"
                      >
                        <div
                          className="flex h-16 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-[#241712]/30 font-mono-tech text-xs font-bold shadow-sm"
                          style={{
                            backgroundColor: product.colors.wrapperPrimary,
                            color: product.colors.foilAccent,
                          }}
                        >
                          {product.cacaoPercent}%
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-condensed text-xl font-bold uppercase leading-tight truncate">
                            {product.title}
                          </h3>
                          <p className="font-body text-xs text-[#241712]/65 truncate">
                            {product.shortNotes.join(' · ')}
                          </p>
                          <div className="mt-1.5 flex items-center justify-between font-mono-tech text-[11px]">
                            <span className="font-bold">
                              {BRAND_CONFIG.currencySymbol}
                              {product.price}
                            </span>
                            {countInBox > 0 && (
                              <span className="rounded-full bg-[#6B7E58] px-2 py-0.5 text-[10px] font-bold text-[#F5ECE2]">
                                {countInBox} IN BOX
                              </span>
                            )}
                          </div>
                        </div>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#241712] text-lg text-[#E5C470] transition-transform group-hover:scale-110">
                          +
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <RivetCard
                bgColorClass="bg-[#EFE4D7]"
                borderColorClass="border-[#241712]/25"
                rivetColor="#241712"
                className="p-6"
              >
                <label
                  htmlFor="flight-gift-note"
                  className="block font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#A84332]"
                >
                  OPTIONAL HANDWRITTEN GIFT CARD NOTE
                </label>
                <textarea
                  id="flight-gift-note"
                  rows={2}
                  maxLength={140}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a note we’ll ink onto our parchment postcard..."
                  className="mt-3 w-full resize-none rounded-xl border border-[#241712]/20 bg-[#F5ECE2] p-3 font-script text-xl text-[#241712] placeholder:font-body placeholder:text-sm placeholder:text-[#241712]/40 focus:border-[#241712] focus:outline-none"
                />
              </RivetCard>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
};
