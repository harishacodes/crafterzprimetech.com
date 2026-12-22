import { useState } from "react";
import navbarFooterLogo from "@/assets/crafterz-logo.png";

interface BrandLogoProps {
  className?: string;
  width?: number;
  height?: number;
  lazy?: boolean;
}

/**
 * Renders the Crafterz Prime Tech brand logo with an inline SVG + wordmark fallback
 * if the image fails to load (e.g., offline or interrupted connection).
 */
export function BrandLogo({
  className = "h-8 sm:h-10 md:h-11 max-w-[140px] sm:max-w-[180px] w-auto object-contain object-left",
  width = 160,
  height = 44,
  lazy = false,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(
    () => typeof navigator !== "undefined" && !navigator.onLine
  );

  if (failed) {
    return (
      <span className="inline-flex items-center gap-2 select-none">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r="19"
            stroke="#2563EB"
            strokeWidth="6"
            strokeDasharray="10 4"
          />
          <path
            d="M15 44L27 32L32 37L46 21M46 21H37M46 21V30"
            stroke="#F97316"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="leading-none text-left">
          <span className="block font-display font-bold text-xs sm:text-sm tracking-wide text-white">
            CRAFTERZ
          </span>
          <span className="block font-display font-semibold text-[9px] sm:text-[10px] tracking-[0.14em] text-[#f97316]">
            PRIME TECH
          </span>
        </span>
      </span>
    );
  }

  return (
    <img
      src={navbarFooterLogo}
      alt="Crafterz Prime Tech"
      width={width}
      height={height}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
