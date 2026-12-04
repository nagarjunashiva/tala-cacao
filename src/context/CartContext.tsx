import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BRAND_CONFIG } from '../config/brand';
import {
  ChocolateBarProduct,
  PackOption,
  PACK_OPTIONS,
  PRODUCTS,
} from '../data/products';

export interface CartBarItem {
  kind: 'bar';
  key: string;
  productId: string;
  packId: PackOption['id'];
  quantity: number;
}

export interface CartFlightItem {
  kind: 'flight';
  key: string;
  slotCount: 4 | 6;
  productIds: string[];
  giftNote: string;
  quantity: number;
}

export type CartLineItem = CartBarItem | CartFlightItem;

interface StoredCartState {
  items: CartLineItem[];
  promoCode: string | null;
}

interface CartContextValue {
  items: CartLineItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addBar: (product: ChocolateBarProduct, packId?: PackOption['id'], qty?: number) => void;
  addFlightBox: (
    slotCount: 4 | 6,
    productIds: string[],
    giftNote: string
  ) => void;
  updateItemQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  promoCode: string | null;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  totalItemsCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
}

const STORAGE_KEY = 'tala-cacao-cart-v1';

const CartContext = createContext<CartContextValue | null>(null);

export function getUnitPriceForBar(
  product: ChocolateBarProduct,
  packId: PackOption['id']
): number {
  const pack = PACK_OPTIONS.find((p) => p.id === packId) ?? PACK_OPTIONS[0];
  const rawTotal = product.price * pack.quantity;
  const discounted = rawTotal * (1 - pack.discountPercent / 100);
  return Math.round(discounted);
}

export function getFlightBoxPrice(productIds: string[]): {
  rawSum: number;
  discountedPrice: number;
  savings: number;
} {
  const rawSum = productIds.reduce((sum, id) => {
    const prod = PRODUCTS.find((p) => p.id === id);
    return sum + (prod ? prod.price : 440);
  }, 0);
  const discountedPrice = Math.round(rawSum * 0.85);
  return {
    rawSum,
    discountedPrice,
    savings: rawSum - discountedPrice,
  };
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartLineItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredCartState;
        return Array.isArray(parsed.items) ? parsed.items : [];
      }
    } catch {
      // ignore corrupted storage
    }
    return [];
  });

  const [promoCode, setPromoCode] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredCartState;
        return parsed.promoCode ?? null;
      }
    } catch {
      // ignore
    }
    return null;
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const payload: StoredCartState = { items, promoCode };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [items, promoCode]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((v) => !v), []);

  const addBar = useCallback(
    (
      product: ChocolateBarProduct,
      packId: PackOption['id'] = 'single',
      qty = 1
    ) => {
      const key = `bar:${product.id}:${packId}`;
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [
          ...prev,
          {
            kind: 'bar',
            key,
            productId: product.id,
            packId,
            quantity: qty,
          },
        ];
      });
      setIsOpen(true);
    },
    []
  );

  const addFlightBox = useCallback(
    (slotCount: 4 | 6, productIds: string[], giftNote: string) => {
      const signature = `${slotCount}:${productIds.join(',')}:${giftNote.trim()}`;
      const key = `flight:${signature}`;
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [
          ...prev,
          {
            kind: 'flight',
            key,
            slotCount,
            productIds,
            giftNote: giftNote.trim(),
            quantity: 1,
          },
        ];
      });
      setIsOpen(true);
    },
    []
  );

  const updateItemQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code first.' };
    }
    const found = BRAND_CONFIG.promoCodes[normalized];
    if (!found) {
      return {
        ok: false,
        message: 'Code not recognized. Try TALA10 for 10% off your tasting bag.',
      };
    }
    setPromoCode(normalized);
    return {
      ok: true,
      message: `${normalized} applied · ${found.discountPercent}% off unlocked`,
    };
  }, []);

  const clearPromoCode = useCallback(() => setPromoCode(null), []);

  const totals = useMemo(() => {
    let count = 0;
    let subtotal = 0;

    for (const item of items) {
      if (item.kind === 'bar') {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) continue;
        const pack = PACK_OPTIONS.find((p) => p.id === item.packId) ?? PACK_OPTIONS[0];
        count += item.quantity * pack.quantity;
        subtotal += getUnitPriceForBar(product, item.packId) * item.quantity;
      } else {
        count += item.quantity * item.slotCount;
        subtotal += getFlightBoxPrice(item.productIds).discountedPrice * item.quantity;
      }
    }

    const promoEntry = promoCode ? BRAND_CONFIG.promoCodes[promoCode] : undefined;
    const discountAmount = promoEntry
      ? Math.round(subtotal * (promoEntry.discountPercent / 100))
      : 0;
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const amountToFreeShipping = Math.max(
      0,
      BRAND_CONFIG.freeShippingThreshold - afterDiscount
    );
    const freeShippingProgress = Math.min(
      100,
      Math.round((afterDiscount / BRAND_CONFIG.freeShippingThreshold) * 100)
    );
    const shippingFee =
      afterDiscount === 0 || amountToFreeShipping === 0
        ? 0
        : BRAND_CONFIG.defaultShippingFee;
    const total = afterDiscount + shippingFee;

    return {
      totalItemsCount: count,
      subtotal,
      discountAmount,
      shippingFee,
      total,
      amountToFreeShipping,
      freeShippingProgress,
    };
  }, [items, promoCode]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addBar,
        addFlightBox,
        updateItemQuantity,
        removeItem,
        clearCart,
        promoCode,
        applyPromoCode,
        clearPromoCode,
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
