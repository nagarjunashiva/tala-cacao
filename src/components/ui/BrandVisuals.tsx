import React from 'react';

export const PaperGrainOverlay: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-[60] opacity-[0.035] mix-blend-multiply"
  >
    <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <filter id="tala-paper-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#tala-paper-grain)" />
    </svg>
  </div>
);

export const CacaoPodMark: React.FC<{
  className?: string;
  color?: string;
  outlineOnly?: boolean;
}> = ({ className = 'w-8 h-10', color = 'currentColor', outlineOnly = false }) => (
  <svg
    viewBox="0 0 64 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 6 C46 14 57 32 56 54 C55 74 43 88 32 92 C21 88 9 74 8 54 C7 32 18 14 32 6 Z"
      fill={outlineOnly ? 'none' : color}
      stroke={color}
      strokeWidth={outlineOnly ? '3' : '1.5'}
      strokeLinejoin="round"
    />
    <path
      d="M32 6 C32 34 32 66 32 92 M32 10 C41 26 44 46 43 66 C42 78 36 86 32 90 M32 10 C23 26 20 46 21 66 C22 78 28 86 32 90"
      stroke={outlineOnly ? color : '#241712'}
      strokeOpacity={outlineOnly ? '0.75' : '0.45'}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M32 6 L34 1"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const StarburstCacaoIcon: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = 'w-10 h-10', color = '#E5C470' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`animate-spin-slow ${className}`}
    aria-hidden="true"
  >
    <path
      d="M32 2 L37 22 L53 11 L42 27 L62 32 L42 37 L53 53 L37 42 L32 62 L27 42 L11 53 L22 37 L2 32 L22 27 L11 11 L27 22 Z"
      fill={color}
    />
    <circle cx="32" cy="32" r="5" fill="#241712" />
  </svg>
);

export const HandDrawnArrow: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = 'w-28 h-16', color = '#E5C470' }) => (
  <svg
    viewBox="0 0 140 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M 8,62 C 36,18 82,16 124,40"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M 106,44 L 127,41 L 118,22"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CacaoSmileyDoodle: React.FC<{ className?: string }> = ({
  className = 'w-24 h-28',
}) => (
  <svg
    viewBox="0 0 100 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M50 12 C72 22 86 44 84 68 C82 92 67 108 50 112 C33 108 18 92 16 68 C14 44 28 22 50 12 Z"
      stroke="#E5C470"
      strokeOpacity="0.35"
      strokeWidth="2.2"
      strokeDasharray="5 4"
    />
    <circle cx="39" cy="56" r="3.5" fill="#E5C470" fillOpacity="0.45" />
    <circle cx="61" cy="56" r="3.5" fill="#E5C470" fillOpacity="0.45" />
    <path
      d="M36 70 C42 80 58 80 64 70"
      stroke="#E5C470"
      strokeOpacity="0.45"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const SlicedPodOutlineDoodle: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = 'w-32 h-40', color = '#E5C470' }) => (
  <svg
    viewBox="0 0 120 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M60 12 C88 26 104 54 102 88 C100 122 80 146 60 152 C40 146 20 122 18 88 C16 54 32 26 60 12 Z"
      stroke={color}
      strokeWidth="2"
      strokeOpacity="0.32"
    />
    <path
      d="M60 28 C78 38 88 60 86 88 C84 114 72 132 60 136 C48 132 36 114 34 88 C32 60 42 38 60 28 Z"
      stroke={color}
      strokeWidth="1.6"
      strokeOpacity="0.28"
    />
    {[48, 66, 84, 102, 118].map((cy, idx) => (
      <g key={cy}>
        <ellipse
          cx={idx % 2 === 0 ? 48 : 50}
          cy={cy}
          rx="8"
          ry="5.5"
          transform={`rotate(-14 ${idx % 2 === 0 ? 48 : 50} ${cy})`}
          stroke={color}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <ellipse
          cx={idx % 2 === 0 ? 72 : 70}
          cy={cy}
          rx="8"
          ry="5.5"
          transform={`rotate(14 ${idx % 2 === 0 ? 72 : 70} ${cy})`}
          stroke={color}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </g>
    ))}
  </svg>
);
