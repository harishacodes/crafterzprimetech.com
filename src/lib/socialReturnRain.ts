export type SocialPlatform = "instagram" | "linkedin";

const STORAGE_KEY = "crafterz_pending_social_visit";
const MAX_RETURN_WINDOW_MS = 30 * 60 * 1000;
const MIN_AWAY_MS = 300;

interface PendingVisit {
  platform: SocialPlatform;
  clickedAt: number;
  leftTab: boolean;
}

function readPending(): PendingVisit | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingVisit;
    if (
      !parsed ||
      (parsed.platform !== "instagram" && parsed.platform !== "linkedin") ||
      typeof parsed.clickedAt !== "number"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writePending(visit: PendingVisit | null) {
  try {
    if (!visit) {
      sessionStorage.removeItem(STORAGE_KEY);
    } else {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(visit));
    }
  } catch {
    // Ignore storage errors in private mode
  }
}

/**
 * Records that the user clicked an outbound Instagram or LinkedIn link
 * so returning to the website tab triggers the logo rain effect.
 */
export function markSocialVisit(platform: SocialPlatform) {
  writePending({
    platform,
    clickedAt: Date.now(),
    leftTab: false,
  });
}

/**
 * Subscribes to tab-return events after an Instagram/LinkedIn click.
 * Returns a cleanup function.
 */
export function subscribeSocialReturnRain(
  onTrigger: (platform: SocialPlatform) => void
): () => void {
  const handleLeave = () => {
    const pending = readPending();
    if (pending && !pending.leftTab) {
      writePending({ ...pending, leftTab: true });
    }
  };

  const handleReturn = () => {
    if (document.visibilityState === "hidden") return;
    const pending = readPending();
    if (!pending) return;

    const elapsed = Date.now() - pending.clickedAt;
    if (elapsed > MAX_RETURN_WINDOW_MS) {
      writePending(null);
      return;
    }

    if (pending.leftTab || elapsed >= MIN_AWAY_MS) {
      writePending(null);
      onTrigger(pending.platform);
    }
  };

  const onVisibilityChange = () => {
    if (document.visibilityState === "hidden") {
      handleLeave();
    } else {
      handleReturn();
    }
  };

  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("blur", handleLeave);
  window.addEventListener("focus", handleReturn);
  window.addEventListener("pageshow", handleReturn);

  return () => {
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("blur", handleLeave);
    window.removeEventListener("focus", handleReturn);
    window.removeEventListener("pageshow", handleReturn);
  };
}
