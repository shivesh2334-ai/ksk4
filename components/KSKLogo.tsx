import { cn } from '@/lib/utils';

interface KSKLogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'gold';
}

export function KSKLogo({ className, variant = 'dark' }: KSKLogoProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="KSK Advisors Logo"
    >
      {/* Shield/Badge background */}
      <defs>
        <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E2147" />
          <stop offset="100%" stopColor="#040B18" />
        </linearGradient>
        <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DAAA2A" />
          <stop offset="50%" stopColor="#C49A22" />
          <stop offset="100%" stopColor="#E8C354" />
        </linearGradient>
        <linearGradient id="gold-stroke" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8C354" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C49A22" stopOpacity="0.3" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer Shield */}
      <path
        d="M60 8 L106 26 L106 66 C106 88 86 108 60 116 C34 108 14 88 14 66 L14 26 Z"
        fill="url(#bg-grad)"
        stroke="url(#gold-stroke)"
        strokeWidth="1.5"
      />

      {/* Inner shield border */}
      <path
        d="M60 16 L100 32 L100 66 C100 85 82 103 60 110 C38 103 20 85 20 66 L20 32 Z"
        fill="none"
        stroke="rgba(196,154,34,0.18)"
        strokeWidth="0.75"
      />

      {/* Three pillars / columns (banking motif) */}
      {/* Left pillar */}
      <rect x="26" y="45" width="9" height="38" rx="1.5" fill="url(#gold-grad)" opacity="0.7" />
      <rect x="24" y="43" width="13" height="4" rx="1" fill="url(#gold-grad)" opacity="0.7" />
      <rect x="24" y="83" width="13" height="3" rx="1" fill="url(#gold-grad)" opacity="0.7" />

      {/* Center pillar (taller) */}
      <rect x="55.5" y="38" width="9" height="45" rx="1.5" fill="url(#gold-grad)" />
      <rect x="53.5" y="36" width="13" height="4.5" rx="1" fill="url(#gold-grad)" />
      <rect x="53.5" y="83" width="13" height="3.5" rx="1" fill="url(#gold-grad)" />

      {/* Right pillar */}
      <rect x="85" y="45" width="9" height="38" rx="1.5" fill="url(#gold-grad)" opacity="0.7" />
      <rect x="83" y="43" width="13" height="4" rx="1" fill="url(#gold-grad)" opacity="0.7" />
      <rect x="83" y="83" width="13" height="3" rx="1" fill="url(#gold-grad)" opacity="0.7" />

      {/* Entablature / top beam */}
      <rect x="22" y="38" width="76" height="4" rx="1.5" fill="url(#gold-grad)" opacity="0.4" />

      {/* Base */}
      <rect x="22" y="87" width="76" height="3.5" rx="1.5" fill="url(#gold-grad)" opacity="0.4" />

      {/* Stars / decorative dots */}
      <circle cx="60" cy="27" r="3" fill="url(#gold-grad)" />
      <circle cx="47" cy="30" r="1.5" fill="url(#gold-grad)" opacity="0.5" />
      <circle cx="73" cy="30" r="1.5" fill="url(#gold-grad)" opacity="0.5" />

      {/* KSK text at bottom */}
      <text
        x="60"
        y="101"
        textAnchor="middle"
        fontSize="10"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fill="url(#gold-grad)"
        letterSpacing="4"
        filter="url(#glow)"
      >
        KSK
      </text>
    </svg>
  );
}

export function KSKLogoFull({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <KSKLogo className="h-12 w-12" />
      <div>
        <div
          className="text-white font-700 text-xl leading-tight"
          style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, letterSpacing: '-0.01em' }}
        >
          KSK Advisors
        </div>
        <div
          className="text-gold-400 text-xs tracking-widest mt-0.5"
          style={{ letterSpacing: '0.18em', fontSize: '9px', color: '#C49A22' }}
        >
          BANKING EXPERIENCE · BUSINESS RESULTS
        </div>
      </div>
    </div>
  );
}
