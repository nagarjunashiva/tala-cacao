import React, { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../../config/brand';
import {
  getFlightBoxPrice,
  getUnitPriceForBar,
  useCart,
} from '../../context/CartContext';
import { PACK_OPTIONS, PRODUCTS } from '../../data/products';
import { useSmoothScroll } from '../../context/SmoothScrollContext';
import { OvalButton } from '../ui/OvalButton';
import { CacaoPodMark } from '../ui/BrandVisuals';

interface OrderReceipt {
  orderId: string;
  totalPaid: number;
  recipientName: string;
  recipientEmail: string;
  cityPin: string;
}

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    updateItemQuantity,
    removeItem,
    clearCart,
    promoCode,
    applyPromoCode,
    clearPromoCode,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    amountToFreeShipping,
    freeShippingProgress,
  } = useCart();
  const { acquireScrollLock, releaseScrollLock } = useSmoothScroll();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'shipping' | 'done'>(
    'bag'
  );
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [cityPin, setCityPin] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (isOpen) {
      acquireScrollLock('cart');
    } else {
      releaseScrollLock('cart');
      if (checkoutStep === 'done') {
        setCheckoutStep('bag');
        setReceipt(null);
      } else if (checkoutStep === 'shipping') {
        setCheckoutStep('bag');
      }
    }
    return () => releaseScrollLock('cart');
  }, [isOpen, acquireScrollLock, releaseScrollLock, checkoutStep]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !recipientEmail.trim() || !cityPin.trim()) {
      return;
    }
    const orderNum = Math.floor(1400 + Math.random() * 599);
    const snapshotTotal = total;
    clearCart();
    setPromoFeedback(null);
    setReceipt({
      orderId: `TC-${orderNum}`,
      totalPaid: snapshotTotal,
      recipientName: recipientName.trim(),
      recipientEmail: recipientEmail.trim(),
      cityPin: cityPin.trim(),
    });
    setCheckoutStep('done');
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-[#1C0F0B]/70 backdrop-blur-[2px] transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l-2 border-[#241712] bg-[#F5ECE2] text-[#241712] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#1C0F0B]/15 px-6 py-5">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#9E3B28]">
              {BRAND_CONFIG.batchNumber} · CHILLED DISPATCH
            </p>
            <h2 className="font-display text-3xl tracking-tight">
              {checkoutStep === 'shipping' ? 'DELIVERY DETAILS' : 'YOUR BAG'}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#1C0F0B]/25 text-[#1C0F0B] hover:bg-[#1C0F0B] hover:text-[#F6EFE8] transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {checkoutStep === 'bag' && (
          <div className="border-b border-[#1C0F0B]/15 bg-[#EBE0D4] px-6 py-3.5">
            <div className="flex items-center justify-between text-xs font-medium">
              <span>
                {amountToFreeShipping > 0
                  ? `Add ${BRAND_CONFIG.currencySymbol}${amountToFreeShipping} more for complimentary cold-pack shipping`
                  : 'Complimentary insulated cold-pack shipping unlocked!'}
              </span>
              <span className="font-mono-tech text-[11px] font-bold">
                {freeShippingProgress}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1C0F0B]/15">
              <div
                className="h-full bg-[#7D5A3C] transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        <div
          data-lenis-prevent
          className="tala-scroll flex-1 overflow-y-auto px-6 py-5"
        >
          {checkoutStep === 'done' && receipt ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-10">
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-xl bg-[#1C0F0B] text-[#D89243] shadow-lg">
                <CacaoPodMark className="h-12 w-9" color="#D89243" />
              </div>
              <span className="font-mono-tech text-xs tracking-[0.25em] text-[#7D5A3C] font-bold">
                ORDER QUEUED · {receipt.orderId}
              </span>
              <h3 className="mt-2 font-display text-4xl">
                PACKED IN COPPER FOIL.
              </h3>
              <p className="mt-3 max-w-xs font-body text-sm text-[#1C0F0B]/80 leading-relaxed">
                Thank you, <strong>{receipt.recipientName}</strong>. Your
                single-estate bars ({BRAND_CONFIG.currencySymbol}
                {receipt.totalPaid}) are scheduled for chilled morning dispatch
                to <strong>{receipt.cityPin}</strong>. Confirmation sent to{' '}
                {receipt.recipientEmail}.
              </p>
              <div className="mt-8">
                <OvalButton
                  label="Keep Exploring"
                  variant="espresso-fill"
                  onClick={() => {
                    setCheckoutStep('bag');
                    setReceipt(null);
                    closeCart();
                  }}
                />
              </div>
            </div>
          ) : checkoutStep === 'shipping' ? (
            <form
              id="tala-shipping-form"
              onSubmit={handlePlaceOrder}
              className="space-y-4 py-2"
            >
              <button
                type="button"
                onClick={() => setCheckoutStep('bag')}
                className="font-mono-tech text-xs underline text-[#241712]/70 hover:text-[#241712] cursor-pointer"
              >
                ← Back to Bag
              </button>

              <div>
                <label className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#241712]/75">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Rohan Kulkarni"
                  className="mt-1.5 w-full rounded-xl border border-[#241712]/25 bg-[#FAF6F0] px-4 py-2.5 font-body text-sm focus:border-[#241712] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#241712]/75">
                  Email for Cold-Pack Tracking
                </label>
                <input
                  type="email"
                  required
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-[#241712]/25 bg-[#FAF6F0] px-4 py-2.5 font-body text-sm focus:border-[#241712] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#241712]/75">
                  Street Address, City &amp; PIN
                </label>
                <textarea
                  rows={3}
                  required
                  value={cityPin}
                  onChange={(e) => setCityPin(e.target.value)}
                  placeholder="14th Cross Indiranagar, Bengaluru 560038"
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#241712]/25 bg-[#FAF6F0] px-4 py-2.5 font-body text-sm focus:border-[#241712] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#241712]/15 bg-[#EBE0D4] p-4 font-body text-xs text-[#241712]/80">
                Includes insulated reflective pouch and frozen gel pack for
                warm-weather transit protection.
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <CacaoPodMark
                className="h-16 w-12 opacity-25"
                color="#1C0F0B"
                outlineOnly
              />
              <p className="mt-4 font-display text-2xl">YOUR BAG IS EMPTY.</p>
              <p className="mt-2 max-w-xs font-body text-sm text-[#1C0F0B]/65">
                Start with single-estate 72% Idukki dark or build your 4-bar
                Tasting Flight.
              </p>
              <div className="mt-6">
                <OvalButton
                  label="Browse All Bars"
                  to="/shop"
                  onClick={closeCart}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => {
                if (item.kind === 'bar') {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const pack =
                    PACK_OPTIONS.find((p) => p.id === item.packId) ??
                    PACK_OPTIONS[0];
                  const unitPrice = getUnitPriceForBar(product, item.packId);

                  return (
                    <div
                      key={item.key}
                      className="flex gap-4 rounded-xl border border-[#1C0F0B]/15 bg-[#EBE0D4]/70 p-3.5"
                    >
                      <div
                        className="flex h-24 w-16 shrink-0 flex-col items-center justify-between rounded-md border border-[#1C0F0B]/25 p-2 text-center shadow-sm"
                        style={{
                          backgroundColor: product.colors.wrapperPrimary,
                          color: product.colors.wrapperText,
                        }}
                      >
                        <span className="font-mono-tech text-[9px] font-bold">
                          {product.cacaoPercent}%
                        </span>
                        <span className="font-display text-xs leading-none">
                          {BRAND_CONFIG.shortName}
                        </span>
                        <span className="font-mono-tech text-[8px] opacity-80">
                          {product.weightGrams}G
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-condensed text-lg font-bold uppercase leading-tight">
                              {product.title}
                            </h4>
                            <p className="font-mono-tech text-[11px] text-[#1C0F0B]/65">
                              {product.cacaoPercent}% CACAO · {pack.label}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            className="text-xs font-mono-tech text-[#1C0F0B]/45 hover:text-[#9E3B28] cursor-pointer"
                          >
                            REMOVE
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#1C0F0B]/25 bg-[#F6EFE8]">
                            <button
                              type="button"
                              onClick={() => updateItemQuantity(item.key, -1)}
                              className="px-2.5 py-1 text-sm font-bold hover:text-[#9E3B28] cursor-pointer"
                            >
                              −
                            </button>
                            <span className="min-w-[1.5rem] text-center font-mono-tech text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateItemQuantity(item.key, 1)}
                              className="px-2.5 py-1 text-sm font-bold hover:text-[#7D5A3C] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono-tech text-sm font-bold">
                            {BRAND_CONFIG.currencySymbol}
                            {unitPrice * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }

                const pricing = getFlightBoxPrice(item.productIds);
                return (
                  <div
                    key={item.key}
                    className="flex gap-4 rounded-xl border border-[#D89243] bg-[#D89243]/15 p-3.5"
                  >
                    <div className="flex h-24 w-16 shrink-0 flex-col items-center justify-center rounded-md border border-[#1C0F0B] bg-[#1C0F0B] p-1.5 text-center text-[#D89243]">
                      <span className="font-display text-lg leading-none">
                        {item.slotCount}X
                      </span>
                      <span className="mt-1 font-mono-tech text-[8px] tracking-wider">
                        FLIGHT
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-condensed text-lg font-bold uppercase leading-tight">
                            Tasting Flight Box ({item.slotCount} Bars)
                          </h4>
                          <p className="font-mono-tech text-[10px] text-[#7D5A3C] font-bold">
                            15% BUNDLE APPLIED
                          </p>
                          <p className="mt-1 font-body text-[11px] text-[#1C0F0B]/70 line-clamp-2">
                            {item.productIds
                              .map(
                                (id) =>
                                  PRODUCTS.find((p) => p.id === id)?.shortTitle ??
                                  id
                              )
                              .join(' · ')}
                          </p>
                          {item.giftNote && (
                            <p className="mt-1 font-serif-editorial italic text-base text-[#9E3B28]">
                              Note: &ldquo;{item.giftNote}&rdquo;
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-xs font-mono-tech text-[#1C0F0B]/45 hover:text-[#9E3B28] cursor-pointer"
                        >
                          REMOVE
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#1C0F0B]/25 bg-[#F6EFE8]">
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.key, -1)}
                            className="px-2.5 py-1 text-sm font-bold cursor-pointer"
                          >
                            −
                          </button>
                          <span className="min-w-[1.5rem] text-center font-mono-tech text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.key, 1)}
                            className="px-2.5 py-1 text-sm font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-mono-tech text-sm font-bold">
                          {BRAND_CONFIG.currencySymbol}
                          {pricing.discountedPrice * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && checkoutStep !== 'done' && (
          <div className="border-t border-[#1C0F0B]/20 bg-[#EBE0D4] px-6 py-5">
            {checkoutStep === 'bag' && (
              <>
                {promoCode ? (
                  <div className="mb-3 flex items-center justify-between rounded-md border border-[#7D5A3C] bg-[#7D5A3C]/15 px-3 py-2 text-xs">
                    <span className="font-mono-tech font-bold text-[#1C0F0B]">
                      {promoCode} ACTIVE (−{BRAND_CONFIG.currencySymbol}
                      {discountAmount})
                    </span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      className="font-mono-tech text-[11px] underline cursor-pointer"
                    >
                      REMOVE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="mb-3 flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try TALA10)"
                      className="flex-1 rounded-md border border-[#1C0F0B]/25 bg-[#F6EFE8] px-3.5 py-2 font-mono-tech text-xs uppercase placeholder:normal-case focus:border-[#1C0F0B] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-md bg-[#1C0F0B] px-4 py-2 font-mono-tech text-xs font-bold text-[#D89243] hover:bg-[#9E3B28] hover:text-[#F6EFE8] transition-colors cursor-pointer"
                    >
                      APPLY
                    </button>
                  </form>
                )}

                {promoFeedback && (
                  <p
                    className={`mb-3 font-mono-tech text-[11px] ${
                      promoFeedback.ok ? 'text-[#7D5A3C]' : 'text-[#9E3B28]'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
              </>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1C0F0B]/75">
                <span>Subtotal</span>
                <span className="font-mono-tech">
                  {BRAND_CONFIG.currencySymbol}
                  {subtotal}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#7D5A3C] font-medium">
                  <span>Promo ({promoCode})</span>
                  <span className="font-mono-tech">
                    −{BRAND_CONFIG.currencySymbol}
                    {discountAmount}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#1C0F0B]/75">
                <span>Cold-Pack Shipping</span>
                <span className="font-mono-tech">
                  {shippingFee === 0
                    ? 'FREE'
                    : `${BRAND_CONFIG.currencySymbol}${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#1C0F0B]/15 pt-2.5 text-base font-bold">
                <span className="font-condensed text-xl tracking-wide">TOTAL</span>
                <span className="font-mono-tech text-lg">
                  {BRAND_CONFIG.currencySymbol}
                  {total}
                </span>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              {checkoutStep === 'bag' ? (
                <OvalButton
                  label="Checkout Cold-Pack Order"
                  variant="espresso-fill"
                  size="lg"
                  className="w-full"
                  onClick={() => setCheckoutStep('shipping')}
                />
              ) : (
                <button
                  type="submit"
                  form="tala-shipping-form"
                  className="w-full rounded-full bg-[#241712] py-3.5 font-condensed text-base font-bold uppercase tracking-[0.14em] text-[#F5ECE2] hover:bg-[#8F2E1E] transition-colors cursor-pointer"
                >
                  Confirm Dispatch · {BRAND_CONFIG.currencySymbol}
                  {total}
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
