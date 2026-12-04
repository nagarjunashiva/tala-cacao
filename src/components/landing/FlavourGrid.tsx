import React, { useState } from 'react';
import { ChocolateBarProduct } from '../../data/products';
import { BRAND_CONFIG } from '../../config/brand';
import { useCart } from '../../context/CartContext';
import { useAppNavigation } from '../../context/NavigationContext';
import { RollingText } from '../ui/RollingText';
import { InteractiveBarCanvas } from '../../three/InteractiveBarCanvas';

interface FlavourCardProps {
  product: ChocolateBarProduct;
  theme?: 'dark-surface' | 'light-surface';
}

const CardBackdropArtwork: React.FC<{
  pattern: ChocolateBarProduct['colors']['backdropPattern'];
  visible: boolean;
}> = ({ pattern, visible }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden transition-all duration-500 ${
      visible ? 'opacity-25 scale-100' : 'opacity-0 scale-90'
    }`}
  >
    {pattern === 'circles' && (
      <svg viewBox="0 0 300 300" className="h-[85%] w-[85%]">
        <circle cx="150" cy="150" r="118" fill="#F5ECE2" fillOpacity="0.45" />
        <circle
          cx="150"
          cy="150"
          r="84"
          fill="none"
          stroke="#E5C470"
          strokeWidth="3"
          strokeDasharray="10 8"
        />
      </svg>
    )}
    {pattern === 'pods' && (
      <svg viewBox="0 0 300 360" className="h-[92%] w-[92%]">
        {[
          [70, 75, -18],
          [220, 95, 22],
          [85, 255, 16],
          [225, 265, -20],
        ].map(([cx, cy, rot], idx) => (
          <path
            key={idx}
            d="M0,-32 C16,-20 24,0 22,18 C20,34 10,46 0,50 C-10,46 -20,34 -22,18 C-24,0 -16,-20 0,-32 Z"
            transform={`translate(${cx} ${cy}) rotate(${rot})`}
            fill="none"
            stroke="#F5ECE2"
            strokeWidth="2.5"
          />
        ))}
      </svg>
    )}
    {pattern === 'diamonds' && (
      <svg viewBox="0 0 300 300" className="h-[88%] w-[88%]">
        <polygon
          points="150,24 276,150 150,276 24,150"
          fill="#F5ECE2"
          fillOpacity="0.28"
        />
        <polygon
          points="150,56 244,150 150,244 56,150"
          fill="none"
          stroke="#E5C470"
          strokeWidth="2.5"
        />
      </svg>
    )}
  </div>
);

export const FlavourCard: React.FC<FlavourCardProps> = ({
  product,
  theme = 'dark-surface',
}) => {
  const [hovered, setHovered] = useState(false);
  const { addBar } = useCart();
  const { navigateWithCurtain } = useAppNavigation();

  const borderClass =
    theme === 'dark-surface'
      ? 'border-[#F5ECE2]/85'
      : 'border-[#241712]/25 hover:border-[#241712]';

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigateWithCurtain(`/product/${product.slug}`)}
      style={{
        backgroundColor: hovered
          ? product.colors.cardHoverBg
          : product.colors.cardBg,
      }}
      className={`flavour-card group relative flex h-[490px] sm:h-[530px] cursor-pointer flex-col justify-between overflow-hidden rounded-[30px] border-2 p-5 sm:p-6 transition-colors duration-500 ${borderClass}`}
    >
      <CardBackdropArtwork
        pattern={product.colors.backdropPattern}
        visible={hovered}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 font-mono-tech text-[10px] font-bold tracking-[0.16em] transition-colors duration-300 ${
            hovered
              ? 'bg-[#F5ECE2]/20 text-[#F5ECE2]'
              : 'bg-[#241712]/10 text-[#241712]'
          }`}
        >
          {product.cacaoPercent}% CACAO · {product.weightGrams}G
        </span>
        <span
          className={`font-mono-tech text-xs font-bold transition-colors duration-300 ${
            hovered ? 'text-[#E5C470]' : 'text-[#241712]/80'
          }`}
        >
          {BRAND_CONFIG.currencySymbol}
          {product.price}
        </span>
      </div>

      <div className="relative z-10 my-2 flex-1">
        <InteractiveBarCanvas
          product={product}
          hovered={hovered}
          tiltAngle={-0.06}
          scale={1.08}
        />
      </div>

      <div className="relative z-10 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p
            className={`mb-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 ${
              hovered ? 'text-[#E5C470]' : 'text-[#241712]/60'
            }`}
          >
            {product.origin}
          </p>
          <h3
            className={`font-display text-3xl sm:text-[2rem] leading-[0.95] transition-colors duration-300 ${
              hovered ? 'text-[#F5ECE2]' : 'text-[#241712]'
            }`}
          >
            <RollingText
              text={product.title.toUpperCase()}
              active={hovered}
              staggerMs={14}
            />
          </h3>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addBar(product, 'single', 1);
          }}
          aria-label={`Quick add ${product.title} to bag`}
          className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-2xl font-light transition-all duration-300 cursor-pointer ${
            hovered
              ? 'scale-110 rotate-90 border-[#E5C470] bg-[#E5C470] text-[#241712] shadow-lg'
              : 'border-[#241712] bg-[#241712] text-[#F5ECE2]'
          }`}
        >
          +
        </button>
      </div>
    </article>
  );
};

interface FlavourGridProps {
  products: ChocolateBarProduct[];
  theme?: 'dark-surface' | 'light-surface';
  className?: string;
}

export const FlavourGrid: React.FC<FlavourGridProps> = ({
  products,
  theme = 'dark-surface',
  className = '',
}) => {
  return (
    <div
      className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {products.map((product) => (
        <FlavourCard key={product.id} product={product} theme={theme} />
      ))}
    </div>
  );
};
