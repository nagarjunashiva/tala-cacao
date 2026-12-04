import React from 'react';

interface ScallopDividerProps {
  fill?: string;
  bg?: string;
  direction?: 'up' | 'down';
  className?: string;
  heightClass?: string;
}

/**
 * Oversized rounded cloud/scallop SVG arch divider separating
 * deep roasted-espresso dark sections and warm parchment sections.
 */
export const ScallopDivider: React.FC<ScallopDividerProps> = ({
  fill = '#241712',
  bg = 'transparent',
  direction = 'up',
  className = '',
  heightClass = 'h-14 sm:h-20 md:h-28',
}) => {
  const arches = [
    'M 0,120',
    'L 0,90',
    'C 35,10 145,10 180,90',
    'C 215,10 325,10 360,90',
    'C 395,10 505,10 540,90',
    'C 575,10 685,10 720,90',
    'C 755,10 865,10 900,90',
    'C 935,10 1045,10 1080,90',
    'C 1115,10 1225,10 1260,90',
    'C 1295,10 1405,10 1440,90',
    'L 1440,120 Z',
  ].join(' ');

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: bg }}
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${
        direction === 'down' ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full ${heightClass}`}
      >
        <path d={arches} fill={fill} />
      </svg>
    </div>
  );
};
