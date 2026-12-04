import React from 'react';

interface RivetCardProps {
  children: React.ReactNode;
  className?: string;
  rivetColor?: string;
  borderColorClass?: string;
  bgColorClass?: string;
  style?: React.CSSProperties;
}

/**
 * Rounded outlined card accented with 4 small circular rivet dots in the inner corners.
 */
export const RivetCard: React.FC<RivetCardProps> = ({
  children,
  className = '',
  rivetColor = '#241712',
  borderColorClass = 'border-[#241712]/25',
  bgColorClass = 'bg-[#F5ECE2]',
  style,
}) => {
  const rivetStyle = { backgroundColor: rivetColor };

  return (
    <div
      style={style}
      className={`relative rounded-[28px] border-2 ${borderColorClass} ${bgColorClass} ${className}`}
    >
      <span
        aria-hidden="true"
        style={rivetStyle}
        className="pointer-events-none absolute top-3.5 left-3.5 h-2 w-2 rounded-full opacity-75"
      />
      <span
        aria-hidden="true"
        style={rivetStyle}
        className="pointer-events-none absolute top-3.5 right-3.5 h-2 w-2 rounded-full opacity-75"
      />
      <span
        aria-hidden="true"
        style={rivetStyle}
        className="pointer-events-none absolute bottom-3.5 left-3.5 h-2 w-2 rounded-full opacity-75"
      />
      <span
        aria-hidden="true"
        style={rivetStyle}
        className="pointer-events-none absolute bottom-3.5 right-3.5 h-2 w-2 rounded-full opacity-75"
      />
      {children}
    </div>
  );
};

