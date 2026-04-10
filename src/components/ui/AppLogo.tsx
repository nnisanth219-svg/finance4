'use client';

import React from 'react';

interface AppLogoProps {
  text?: string;
  size?: number;
  className?: string;
  onClick?: () => void;
}

function AppLogo({
  text,
  size = 28,
  className = '',
  onClick,
}: AppLogoProps) {
  return (
    <div
      className={`flex items-center gap-2.5 ${onClick ? 'cursor-pointer hover:opacity-80' : ''} ${className}`}
      onClick={onClick}
    >
      {/* Custom Longview icon - horizon/landscape motif */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        className="flex-shrink-0"
      >
        <rect width="32" height="32" rx="7" fill="var(--color-midnight)" />
        <path
          d="M6 20L12 14L18 18L26 10"
          stroke="var(--color-amber)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="10" r="2" fill="var(--color-amber)" />
      </svg>

      {/* Show text if provided */}
      {text && (
        <span
          className="font-semibold tracking-tight"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: size * 0.65,
            color: 'var(--color-midnight)',
            letterSpacing: '-0.02em'
          }}
        >
          {text}
        </span>
      )}
    </div>
  );
}

export default AppLogo;
