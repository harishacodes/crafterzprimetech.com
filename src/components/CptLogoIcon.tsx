export function CptLogoIcon({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cptGearBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38A1F3" />
          <stop offset="100%" stopColor="#0D47A1" />
        </linearGradient>
        <linearGradient id="cptArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0B3D91" />
          <stop offset="55%" stopColor="#1976D2" />
          <stop offset="100%" stopColor="#FF9800" />
        </linearGradient>
      </defs>
      {/* Left/top blue gear section */}
      <path
        fill="url(#cptGearBlue)"
        d="M54 14h12l2.5 9.5c3 .7 5.8 1.9 8.5 3.4l8-5.5 8.5 8.5-5.5 8c1.5 2.7 2.7 5.5 3.4 8.5L101 49v4l-13 13c-.3-14.5-12-26-26.5-26-14.8 0-26.8 12-26.8 26.8 0 4.5 1.1 8.8 3.1 12.6L26 91l-7.5-7.5 5.5-8c-1.5-2.7-2.7-5.5-3.4-8.5L11 64V52l9.5-2.5c.7-3 1.9-5.8 3.4-8.5l-5.5-8 8.5-8.5 8 5.5c2.7-1.5 5.5-2.7 8.5-3.4L54 14z"
      />
      {/* Right/bottom orange-navy gear section */}
      <path
        fill="#F57C00"
        d="M101 58v10l-9.5 2.5c-.7 3-1.9 5.8-3.4 8.5l5.5 8-8.5 8.5-8-5.5c-2.7 1.5-5.5 2.7-8.5 3.4L66 103H54l-2.5-9.5-4.5-1.5 10.5-10.5c1.3.2 2.7.3 4 .3 14.8 0 26.8-12 26.8-26.8 0-2-.2-3.9-.6-5.8L101 58z"
      />
      {/* Inner blue arc */}
      <path
        fill="none"
        stroke="#1E88E5"
        strokeWidth="6.5"
        strokeLinecap="round"
        d="M42 66a18 18 0 0 1 18-18"
      />
      {/* Orange hammer */}
      <g transform="translate(59 42) rotate(-45)">
        <rect x="-11" y="-3" width="12" height="5.5" rx="1.5" fill="#FF8F00" />
        <rect x="-1" y="-7.5" width="7" height="14" rx="2" fill="#FF8F00" />
      </g>
      {/* Hammer impact lines */}
      <path
        fill="none"
        stroke="#FF8F00"
        strokeWidth="2.8"
        strokeLinecap="round"
        d="M62 29c5 .5 9.5 3 12.5 7M66 36l4-2M68 41l4.5.5"
      />
      {/* White cutout + growth arrow */}
      <path
        fill="#FFFFFF"
        d="M18 99l28-30 11 11 25-27-8-6 27-9-8 27-6-8-30 33-11-11-21 20z"
      />
      <path
        fill="url(#cptArrowGrad)"
        d="M21 97l25-27 11 11 27-29-7-5 24-8-7 24-5-7-32 34-11-11-19 18z"
      />
    </svg>
  );
}
