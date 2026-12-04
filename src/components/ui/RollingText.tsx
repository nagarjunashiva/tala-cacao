import React from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
  active?: boolean;
  staggerMs?: number;
}

/**
 * Staggered slot-machine vertical letter-roll hover typography.
 * Works either inside a parent with `group/roll` class or via `active` boolean prop.
 */
export const RollingText: React.FC<RollingTextProps> = ({
  text,
  className = '',
  active = false,
  staggerMs = 16,
}) => {
  const chars = Array.from(text);

  return (
    <span
      className={`inline-flex overflow-hidden leading-[1.05] select-none ${
        active ? 'rolling-active' : ''
      } ${className}`}
      aria-label={text}
    >
      {chars.map((char, idx) => {
        const displayChar = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={`${idx}-${char}`}
            aria-hidden="true"
            className="relative inline-block overflow-hidden h-[1.08em]"
          >
            <span
              className="rolling-text-char-inner flex flex-col"
              style={{ transitionDelay: `${idx * staggerMs}ms` }}
            >
              <span className="block h-[1.08em] leading-[1.08em]">{displayChar}</span>
              <span className="block h-[1.08em] leading-[1.08em]">{displayChar}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
};
