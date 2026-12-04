import React from 'react';
import { RollingText } from './RollingText';
import { useAppNavigation } from '../../context/NavigationContext';

interface OvalButtonProps {
  label: string;
  to?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'ink' | 'parchment' | 'gold' | 'espresso-fill';
  className?: string;
  size?: 'md' | 'lg';
  type?: 'button' | 'submit';
  disabled?: boolean;
}

/**
 * Hand-Drawn Ink Oval CTA button with staggered vertical slot-machine character roll
 * and subtle 1.04 scale micro-motion on hover.
 */
export const OvalButton: React.FC<OvalButtonProps> = ({
  label,
  to,
  onClick,
  variant = 'ink',
  className = '',
  size = 'md',
  type = 'button',
  disabled = false,
}) => {
  const { navigateWithCurtain } = useAppNavigation();

  const paletteMap = {
    ink: {
      stroke: '#241712',
      text: 'text-[#241712]',
      fillHover: 'group-hover/roll:fill-[#241712]/5',
    },
    parchment: {
      stroke: '#F5ECE2',
      text: 'text-[#F5ECE2]',
      fillHover: 'group-hover/roll:fill-[#F5ECE2]/10',
    },
    gold: {
      stroke: '#E5C470',
      text: 'text-[#E5C470]',
      fillHover: 'group-hover/roll:fill-[#E5C470]/15',
    },
    'espresso-fill': {
      stroke: '#241712',
      text: 'text-[#F5ECE2]',
      fillHover: 'fill-[#241712]',
    },
  }[variant];

  const paddingClass =
    size === 'lg'
      ? 'px-9 py-4 text-sm sm:text-base'
      : 'px-7 py-3.5 text-xs sm:text-sm';

  const content = (
    <>
      <svg
        viewBox="0 0 240 76"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible transition-transform duration-300 ease-out group-hover/roll:scale-[1.04]"
      >
        <path
          d="M 18,38 C 16,14 64,6 122,7 C 184,8 226,18 224,39 C 222,60 174,69 116,68 C 56,67 20,58 18,38 Z"
          fill={variant === 'espresso-fill' ? '#241712' : 'transparent'}
          stroke={paletteMap.stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          className={`transition-colors duration-300 ${
            variant !== 'espresso-fill' ? paletteMap.fillHover : ''
          }`}
        />
        <path
          d="M 23,35 C 27,16 74,9 128,9 C 180,9 219,21 221,37 C 222,55 170,65 114,65 C 62,65 21,54 23,35 Z"
          fill="none"
          stroke={paletteMap.stroke}
          strokeWidth="1.05"
          strokeOpacity="0.45"
          strokeDasharray="180 14"
        />
      </svg>
      <span className="relative z-10 font-condensed font-bold uppercase tracking-[0.14em]">
        <RollingText text={label} staggerMs={15} />
      </span>
    </>
  );

  const sharedClasses = `group/roll relative inline-flex items-center justify-center cursor-pointer select-none transition-transform duration-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${paddingClass} ${paletteMap.text} ${className}`;

  if (to) {
    return (
      <a
        href={to}
        onClick={(e) => {
          e.preventDefault();
          onClick?.(e);
          navigateWithCurtain(to);
        }}
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={sharedClasses}
    >
      {content}
    </button>
  );
};
