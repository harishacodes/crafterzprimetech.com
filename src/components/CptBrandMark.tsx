import fallbackLogo from "@/assets/growth-logo.png";

interface CptBrandMarkProps {
  alt?: string;
  className?: string;
}

/**
 * Renders the CPT brand mark (/favicon.png), falling back at most once
 * to the bundled growth-logo.png without triggering repeated onError loops.
 */
export function CptBrandMark({
  alt = "CPT AI",
  className = "w-full h-full object-contain rounded-lg",
}: CptBrandMarkProps) {
  return (
    <img
      src="/favicon.png"
      alt={alt}
      width={32}
      height={32}
      decoding="async"
      onError={(e) => {
        const img = e.currentTarget;
        if (img.dataset.fallbackApplied === "1") {
          img.onerror = null;
          return;
        }
        img.dataset.fallbackApplied = "1";
        img.src = fallbackLogo;
      }}
      className={className}
    />
  );
}
