import { useState } from "react";

interface ServiceImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  isLight?: boolean;
}

/**
 * Service preview image that cleanly falls back to a crisp vector card visual
 * without retrying extra external URLs when offline or blocked.
 */
export function ServiceImage({
  src,
  alt,
  title,
  className = "w-full h-full object-cover",
  isLight = false,
}: ServiceImageProps) {
  const [failed, setFailed] = useState(
    () => typeof navigator !== "undefined" && !navigator.onLine
  );

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center relative overflow-hidden ${
          isLight
            ? "bg-gradient-to-br from-[#1d1d1f] to-[#000000] text-white"
            : "bg-gradient-to-br from-[#18181b] to-[#09090b] text-white"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"
        />
        <div className="relative z-10 max-w-xs space-y-2">
          <div className="w-11 h-11 mx-auto rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="w-6 h-6"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="19"
                stroke="#60A5FA"
                strokeWidth="6"
                strokeDasharray="10 4"
              />
              <path
                d="M15 44L27 32L32 37L46 21M46 21H37M46 21V30"
                stroke="#FB923C"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="font-display font-semibold text-base sm:text-lg text-white">
            {title}
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/60">
            Crafterz Prime Tech
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={800}
      height={600}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
