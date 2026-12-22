export function GmailIcon({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Left blue leg */}
      <path
        fill="#4285F4"
        d="M12 36v52c0 6.6 5.4 12 12 12h12V55L12 36z"
      />
      {/* Right green leg */}
      <path
        fill="#34A853"
        d="M108 36v52c0 6.6-5.4 12-12 12H84V55l24-19z"
      />
      {/* Left dark-red corner fold */}
      <path
        fill="#C5221F"
        d="M12 36l24 19V30L25.6 22.2C18.5 16.9 12 22 12 31v5z"
      />
      {/* Right yellow corner fold */}
      <path
        fill="#FBBC04"
        d="M108 36L84 55V30l10.4-7.8C101.5 16.9 108 22 108 31v5z"
      />
      {/* Center red M fold */}
      <path
        fill="#EA4335"
        d="M36 55V30l24 18L84 30v25L60 73 36 55z"
      />
    </svg>
  );
}

export function PhoneAppIcon({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="4" y="4" width="112" height="112" rx="28" fill="#00B159" />
      <path
        fill="#FFFFFF"
        d="M37.4 29h12.3c2.4 0 4.5 1.7 5 4.1l3.1 13.7c.4 1.9-.3 3.9-1.8 5.1l-6.4 5.2c4.4 8.6 11.4 15.6 20 20l5.2-6.4c1.2-1.5 3.2-2.2 5.1-1.8l13.7 3.1c2.4.5 4.1 2.6 4.1 5v12.3c0 2.9-2.4 5.2-5.3 5-33-2.2-59.4-28.6-61.6-61.6-.2-2.9 2.1-5.3 5-5.3h1.6z"
      />
    </svg>
  );
}

export function WhatsAppAppIcon({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="waContactGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#61FD7D" />
          <stop offset="100%" stopColor="#0BC03C" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#waContactGrad)" />
      <path
        fill="#FFFFFF"
        d="M60.2 22C39.2 22 22.1 38.9 22.1 59.8c0 7.1 2 14 5.7 20l-6 21.8 22.4-5.9c5.8 3.1 12.2 4.8 18.8 4.8h.1c21 0 38.1-16.9 38.1-37.8C101.2 38.9 81.2 22 60.2 22zm0 68.9c-5.9 0-11.7-1.6-16.8-4.6l-1.2-.7-13.3 3.5 3.6-12.9-.8-1.3c-3.3-5.2-5.1-11.3-5.1-17.5 0-18.1 14.9-32.9 33.2-32.9 8.9 0 17.2 3.4 23.5 9.7 6.3 6.2 9.7 14.5 9.7 23.3 0 18.2-14.9 33.4-32.8 33.4zm18.2-24.9c-1-.5-5.9-2.9-6.8-3.2-.9-.3-1.6-.5-2.2.5-.7 1-2.6 3.2-3.2 3.9-.6.7-1.2.8-2.2.3-1-.5-4.2-1.5-8-4.9-3-2.6-5-5.9-5.6-6.9-.6-1-.1-1.5.4-2 .5-.5 1-1.2 1.5-1.8.5-.6.7-1 1-1.7.3-.7.2-1.3-.1-1.8-.3-.5-2.2-5.4-3.1-7.4-.8-1.9-1.6-1.7-2.2-1.7h-1.9c-.7 0-1.7.3-2.6 1.3-.9 1-3.5 3.4-3.5 8.2s3.6 9.5 4.1 10.2c.5.7 7 10.7 17 15 2.4 1 4.2 1.6 5.7 2.1 2.4.8 4.6.7 6.3.4 1.9-.3 5.9-2.4 6.7-4.7.8-2.3.8-4.3.6-4.7-.3-.5-.9-.7-1.9-1.2z"
      />
    </svg>
  );
}

export function LocationMapIcon({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Light map border */}
      <path
        fill="#E3F2FD"
        d="M22 64h76c3.5 0 6.5 2.2 7.5 5.5l10 34c1.4 4.8-2.2 9.5-7.2 9.5H11.7c-5 0-8.6-4.7-7.2-9.5l10-34C15.5 66.2 18.5 64 22 64z"
      />
      {/* Map green base */}
      <path
        fill="#0F9D58"
        d="M27 72h66l8 33H19l8-33z"
      />
      {/* Map blue water block */}
      <path fill="#1E88E5" d="M68 72h25l8 33H56l12-33z" />
      <path fill="#1E88E5" d="M19 105l8-15 20 15H19z" />
      {/* Map yellow roads */}
      <path fill="#F4B400" d="M23 93l44-21h10L25 100z" />
      <path fill="#F4B400" d="M58 84l39 16-3 5-41-17z" />
      {/* Two-tone red pin */}
      <path
        fill="#EA4335"
        d="M60 8C42.3 8 28 22.3 28 40c0 22 32 52 32 52V8z"
      />
      <path
        fill="#C51104"
        d="M60 8v84s32-30 32-52c0-17.7-14.3-32-32-32z"
      />
      <circle cx="60" cy="40" r="13" fill="#FFFFFF" />
    </svg>
  );
}

export function WorkingHoursIcon({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Green clock ring */}
      <circle cx="38" cy="54" r="32" fill="#25AE66" />
      <circle cx="38" cy="54" r="24" fill="#FFFFFF" />
      {/* Clock ticks & hands */}
      <rect x="36.5" y="34" width="3" height="6" rx="1.5" fill="#2B2B5E" />
      <rect x="36.5" y="68" width="3" height="6" rx="1.5" fill="#2B2B5E" />
      <rect x="18" y="52.5" width="6" height="3" rx="1.5" fill="#2B2B5E" />
      <path d="M38 54L38 40" stroke="#4B7FD1" strokeWidth="5" strokeLinecap="round" />
      <path d="M38 54L29 63" stroke="#4B7FD1" strokeWidth="5" strokeLinecap="round" />
      <circle cx="38" cy="54" r="4.5" fill="#6FA4EC" />

      {/* Person shoulders / shirt */}
      <path
        fill="#EAECEF"
        d="M42 108c2-18 14-28 32-28s30 10 32 28H42z"
      />
      {/* Neck */}
      <rect x="67" y="61" width="14" height="14" rx="5" fill="#F8A88D" />
      {/* Hair */}
      <path
        fill="#32315D"
        d="M54 34c0-10 8-18 20-18h6c10 0 17 7 17 17v12H54V34z"
      />
      {/* Ears */}
      <circle cx="53" cy="45" r="5.5" fill="#FFAA8D" />
      <circle cx="95" cy="45" r="5.5" fill="#FFAA8D" />
      {/* Face */}
      <rect x="54" y="29" width="40" height="36" rx="16" fill="#FFC3AC" />
      {/* Brows & eyes & smile */}
      <rect x="62" y="37" width="6" height="2.5" rx="1.2" fill="#32315D" />
      <rect x="80" y="37" width="6" height="2.5" rx="1.2" fill="#32315D" />
      <circle cx="65" cy="43" r="2.2" fill="#32315D" />
      <circle cx="83" cy="43" r="2.2" fill="#32315D" />
      <path
        d="M68 53c3.5 3.5 8.5 3.5 12 0"
        fill="none"
        stroke="#32315D"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Laptop */}
      <path fill="#9CD4FB" d="M46 74h56l-5 34H51l-5-34z" />
      <circle cx="74" cy="90" r="6" fill="#FFFFFF" />
      <rect x="50" y="102" width="48" height="6" fill="#4A77C5" />

      {/* Mouse */}
      <path fill="#FF7167" d="M25 108c0-5 3-8 7-8s7 3 7 8H25z" />
      <rect x="31" y="100" width="2" height="5" fill="#32315D" />

      {/* Desk */}
      <rect x="12" y="108" width="98" height="7" rx="3" fill="#FFC894" />
    </svg>
  );
}
