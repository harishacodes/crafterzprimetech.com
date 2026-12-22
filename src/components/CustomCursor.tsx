import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPointerInteractive, setIsPointerInteractive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorLabeled = target.closest("[data-cursor]") as HTMLElement | null;
      if (cursorLabeled?.dataset.cursor) {
        setHoverLabel(cursorLabeled.dataset.cursor);
        setIsPointerInteractive(true);
        return;
      }

      setHoverLabel(null);
      const interactive = target.closest("a, button, [role='button']");
      setIsPointerInteractive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      {hoverLabel ? (
        <div className="-translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[11px] font-display font-bold uppercase tracking-widest shadow-md">
          {hoverLabel}
        </div>
      ) : (
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 ${
            isPointerInteractive
              ? "w-8 h-8 border border-accent bg-accent/15"
              : "w-2.5 h-2.5 bg-accent"
          }`}
        />
      )}
    </div>
  );
}
