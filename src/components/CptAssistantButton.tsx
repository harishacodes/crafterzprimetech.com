import { lazy, Suspense, useState } from "react";
import { X } from "lucide-react";
import { CptBrandMark } from "@/components/CptBrandMark";

const CptAssistantPanel = lazy(() => import("@/components/CptAssistantPanel"));

export function CptAssistantButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close CPT AI Assistant" : "Open CPT AI Assistant"}
        aria-expanded={open}
        title="Ask CPT AI about Crafterz Prime Tech"
        className="fixed bottom-[3.625rem] right-3 sm:bottom-[4.75rem] sm:right-5 z-40 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white text-[#1d1d1f] border border-black/15 shadow-[0_10px_28px_rgba(0,0,0,0.35)] hover:scale-[1.06] active:scale-[0.96] transition-transform duration-200 p-1 sm:p-1.5 overflow-hidden"
      >
        {open ? (
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#1d1d1f]" aria-hidden="true" />
        ) : (
          <CptBrandMark alt="CPT AI" />
        )}
      </button>

      {open && (
        <Suspense fallback={null}>
          <CptAssistantPanel onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
