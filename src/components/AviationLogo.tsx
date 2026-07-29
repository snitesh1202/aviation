import React from 'react';

interface AviationLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const AviationLogo: React.FC<AviationLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = true,
}) => {
  const dimensions = {
    sm: { height: 44, logoSize: 36, titleText: 'text-base', taglineText: 'text-[9px]' },
    md: { height: 56, logoSize: 48, titleText: 'text-xl', taglineText: 'text-xs' },
    lg: { height: 72, logoSize: 64, titleText: 'text-2xl', taglineText: 'text-sm' },
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Icon matching user's exact uploaded Aviation Life logo */}
      <div
        className="relative flex items-center justify-center shrink-0 rounded-full bg-gradient-to-b from-[#38BDF8] via-[#7DD3FC] to-[#BAE6FD] shadow-md border-2 border-white/80 overflow-hidden"
        style={{ width: dimensions.logoSize, height: dimensions.logoSize }}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full object-cover"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sky background circle */}
          <circle cx="100" cy="100" r="100" fill="#60A5FA" />
          <circle cx="100" cy="95" r="75" fill="#93C5FD" opacity="0.6" />
          <circle cx="100" cy="90" r="50" fill="#E0F2FE" opacity="0.8" />

          {/* Airplane Silhouette flying upwards */}
          <g transform="translate(100, 85) scale(0.85)">
            {/* Fuselage */}
            <path
              d="M0 -65 C5 -55, 6 -20, 6 40 C6 50, 4 60, 0 65 C-4 60, -6 50, -6 40 C-6 -20, -5 -55, 0 -65 Z"
              fill="#0F172A"
            />
            {/* Nose Cone highlight */}
            <path d="M0 -65 C2 -60, 2 -55, 0 -50 C-2 -55, -2 -60, 0 -65 Z" fill="#F97316" />
            
            {/* Main Wings */}
            <path
              d="M0 -15 L80 15 L78 25 L6 5 L0 5 L-6 5 L-78 25 L-80 15 Z"
              fill="#0F172A"
            />
            {/* Winglets */}
            <path d="M80 15 L83 2 L78 2 Z" fill="#0F172A" />
            <path d="M-80 15 L-83 2 L-78 2 Z" fill="#0F172A" />

            {/* Engines under wings */}
            <rect x="25" y="10" width="8" height="18" rx="3" fill="#1E293B" />
            <rect x="45" y="16" width="7" height="15" rx="3" fill="#1E293B" />
            <rect x="-33" y="10" width="8" height="18" rx="3" fill="#1E293B" />
            <rect x="-52" y="16" width="7" height="15" rx="3" fill="#1E293B" />

            {/* Tail Wing */}
            <path
              d="M0 35 L30 58 L25 65 L0 52 L-25 65 L-30 58 Z"
              fill="#0F172A"
            />
            {/* Cockpit Window */}
            <ellipse cx="0" cy="-45" rx="4" ry="2" fill="#FEF08A" />
          </g>

          {/* Clouds at the bottom */}
          <path
            d="M 10 170 Q 30 140 60 155 Q 80 130 110 145 Q 140 125 170 150 Q 190 160 200 180 L 200 200 L 0 200 Z"
            fill="#FFFFFF"
          />
          <path
            d="M 10 175 Q 30 145 60 160 Q 80 135 110 150 Q 140 130 170 155 L 200 200 L 0 200 Z"
            fill="none"
            stroke="#0F2C59"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col justify-center">
        <span
          className={`font-black tracking-tight text-[#0F2C59] leading-none ${dimensions.titleText}`}
          style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
        >
          AVIATION LIFE
        </span>
        {showTagline && (
          <span
            className={`font-bold tracking-widest text-[#B91C1C] uppercase leading-tight ${dimensions.taglineText}`}
          >
            Come Fly With Us
          </span>
        )}
      </div>
    </div>
  );
};
