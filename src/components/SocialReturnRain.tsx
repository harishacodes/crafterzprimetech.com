import { CSSProperties, useEffect, useState } from "react";
import { CptBrandMark } from "@/components/CptBrandMark";
import {
  SocialPlatform,
  subscribeSocialReturnRain,
} from "@/lib/socialReturnRain";

interface RainDrop {
  id: number;
  leftPct: number;
  sizePx: number;
  delaySec: number;
  durationSec: number;
  driftPx: number;
  rotateDeg: number;
  kind: "brand" | "social";
}

const DROP_COUNT = 30;
const RAIN_CLEANUP_MS = 4800;

function createDrops(): RainDrop[] {
  return Array.from({ length: DROP_COUNT }, (_, idx) => {
    const lane = (idx + 0.5) / DROP_COUNT;
    const jitter = ((idx * 37) % 10) - 5;
    return {
      id: idx,
      leftPct: Math.min(95, Math.max(3, lane * 100 + jitter * 0.6)),
      sizePx: 30 + ((idx * 11) % 16),
      delaySec: ((idx * 7) % 15) * 0.085,
      durationSec: 2.4 + ((idx * 13) % 14) * 0.1,
      driftPx: (((idx * 29) % 16) - 8) * 5,
      rotateDeg: (((idx * 19) % 14) - 7) * 6,
      kind: idx % 2 === 0 ? "social" : "brand",
    };
  });
}

function InstagramRainBadge() {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="igRainGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill="url(#igRainGrad)" />
      <rect
        x="11"
        y="11"
        width="26"
        height="26"
        rx="7.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <circle
        cx="24"
        cy="24"
        r="6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <circle cx="31.5" cy="16.5" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}

function LinkedInRainBadge() {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#0A66C2" />
      <circle cx="15.5" cy="15.5" r="2.7" fill="#FFFFFF" />
      <rect x="13" y="20.5" width="5" height="14.5" rx="1.2" fill="#FFFFFF" />
      <path
        d="M22.5 20.5h4.7v2c.9-1.4 2.5-2.4 4.8-2.4 3.8 0 6 2.3 6 6.7V35h-5v-7.3c0-2-.8-3.3-2.6-3.3-1.7 0-2.9 1.2-2.9 3.3V35h-5V20.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function SocialReturnRain() {
  const [activeShower, setActiveShower] = useState<{
    key: number;
    platform: SocialPlatform;
    drops: RainDrop[];
  } | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeSocialReturnRain((platform) => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      setActiveShower({
        key: Date.now(),
        platform,
        drops: createDrops(),
      });
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!activeShower) return;
    const timer = window.setTimeout(() => {
      setActiveShower(null);
    }, RAIN_CLEANUP_MS);
    return () => window.clearTimeout(timer);
  }, [activeShower]);

  if (!activeShower) return null;

  return (
    <div
      key={activeShower.key}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[80] overflow-hidden select-none"
    >
      {activeShower.drops.map((drop) => (
        <div
          key={drop.id}
          style={
            {
              left: `${drop.leftPct}%`,
              width: `${drop.sizePx}px`,
              height: `${drop.sizePx}px`,
              animationDelay: `${drop.delaySec}s`,
              animationDuration: `${drop.durationSec}s`,
              "--rain-drift": `${drop.driftPx}px`,
              "--rain-rot": `${drop.rotateDeg}deg`,
            } as CSSProperties
          }
          className="animate-logo-rain absolute -top-14 flex items-center justify-center drop-shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
        >
          {drop.kind === "social" ? (
            activeShower.platform === "instagram" ? (
              <InstagramRainBadge />
            ) : (
              <LinkedInRainBadge />
            )
          ) : (
            <div className="w-full h-full rounded-xl bg-white p-1.5 border border-black/10 flex items-center justify-center">
              <CptBrandMark
                alt=""
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
