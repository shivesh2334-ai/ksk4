'use client';
import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'icon';
}

export default function Logo({ size = 'md', variant = 'full' }: LogoProps) {
  const dims = { sm: 32, md: 42, lg: 56 };
  const d = dims[size];
  const textSizes = { sm: 'text-lg', md: 'text-2xl', lg: 'text-3xl' };
  const subSizes = { sm: 'text-[7px]', md: 'text-[9px]', lg: 'text-[11px]' };

  return (
    <div className="flex items-center gap-3">
      {/* SVG Icon Mark */}
      <svg width={d} height={d} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8c060" />
            <stop offset="50%" stopColor="#C9A84C" />
            <stop offset="100%" stopColor="#a07828" />
          </linearGradient>
          <linearGradient id="navyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3d72" />
            <stop offset="100%" stopColor="#091a3a" />
          </linearGradient>
          <clipPath id="hexClip">
            <polygon points="28,2 52,16 52,40 28,54 4,40 4,16" />
          </clipPath>
        </defs>

        {/* Hexagon base */}
        <polygon
          points="28,2 52,16 52,40 28,54 4,40 4,16"
          fill="url(#navyGrad)"
          stroke="url(#goldGrad)"
          strokeWidth="1.5"
        />

        {/* Rising bars — growth / capital */}
        <rect x="12" y="32" width="6" height="12" rx="1" fill="url(#goldGrad)" opacity="0.7" />
        <rect x="21" y="24" width="6" height="20" rx="1" fill="url(#goldGrad)" opacity="0.85" />
        <rect x="30" y="16" width="6" height="28" rx="1" fill="url(#goldGrad)" />

        {/* Upward arrow overlay on tallest bar */}
        <polygon points="33,10 36,16 30,16" fill="#e8c060" />

        {/* Horizontal baseline */}
        <line x1="10" y1="45" x2="46" y2="45" stroke="url(#goldGrad)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      {variant === 'full' && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-semibold tracking-wider text-gold-gradient ${textSizes[size]}`}
            style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '0.12em' }}
          >
            KSK<span className="text-white/80 font-light mx-0.5"> </span>ADVISORS
          </span>
          <span
            className={`${subSizes[size]} tracking-[0.22em] uppercase text-gold-500/70 mt-0.5`}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Banking Experience. Business Results.
          </span>
        </div>
      )}
    </div>
  );
}
