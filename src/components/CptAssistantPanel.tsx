import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Send, ArrowRight, RotateCcw } from "lucide-react";
import { CptBrandMark } from "@/components/CptBrandMark";
import { CptMessage, QUICK_PROMPTS, getCptReply } from "@/lib/cptAssistantEngine";

interface CptAssistantPanelProps {
  onClose: () => void;
}

const INITIAL_MESSAGE: CptMessage = {
  id: "cpt-welcome",
  role: "assistant",
  text: "Hi! I'm CPT AI. Ask me anything about Crafterz Prime Tech—our 9 services, development stack, pricing, timelines, or how to start your project.",
};

const NAVBAR_HEIGHT = 64;

export default function CptAssistantPanel({ onClose }: CptAssistantPanelProps) {
  const [messages, setMessages] = useState<CptMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [mobileViewport, setMobileViewport] = useState<{
    top: number;
    height: number;
  } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Keep mobile chat strictly below the fixed 64px navbar and above the virtual keyboard
  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth >= 640) {
        setMobileViewport(null);
        return;
      }
      const vv = window.visualViewport;
      const vpHeight = vv ? vv.height : window.innerHeight;
      const vpOffsetTop = vv ? vv.offsetTop : 0;
      const safeTop = vpOffsetTop + NAVBAR_HEIGHT;
      const availableHeight = Math.max(vpHeight - NAVBAR_HEIGHT, 240);
      setMobileViewport({ top: safeTop, height: availableHeight });
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("scroll", updateViewport);
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing, mobileViewport]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const askQuestion = (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || typing) return;

    const userMsg: CptMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      const answer = getCptReply(clean);
      const botMsg: CptMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: answer.text,
        action: answer.action,
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 260);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CPT AI Studio Assistant"
      onClick={onClose}
      style={
        mobileViewport
          ? {
              top: `${mobileViewport.top}px`,
              height: `${mobileViewport.height}px`,
              bottom: "auto",
            }
          : undefined
      }
      className="fixed inset-x-0 top-16 bottom-0 z-[45] sm:inset-0 sm:z-[60] flex items-end justify-center sm:justify-end p-2.5 sm:p-5 bg-black/60 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-none sm:pointer-events-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="pointer-events-auto w-full max-h-full h-[min(100%,520px)] sm:w-[380px] md:w-[400px] sm:h-[min(74dvh,560px)] sm:mb-[7.75rem] rounded-3xl bg-[#0d0d0d] text-white border border-white/[0.15] shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-black border-b border-white/[0.1] flex-shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center flex-shrink-0">
              <CptBrandMark alt="Crafterz Prime Tech" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-display font-semibold text-white truncate">
                CPT AI Assistant
              </div>
              <p className="text-[11px] text-[#86868b] truncate">
                Crafterz Prime Tech • Instant Help
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              type="button"
              onClick={() => setMessages([INITIAL_MESSAGE])}
              aria-label="Reset chat"
              title="Reset chat"
              className="p-2 text-[#86868b] hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CPT AI Assistant"
              className="p-2 text-[#86868b] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages — flexible height so mobile keyboard never clips header/input */}
        <div
          ref={scrollRef}
          className="flex-1 min-h-0 overflow-y-auto p-3.5 sm:p-4 space-y-3 bg-[#0d0d0d]"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed ${
                  msg.role === "user"
                    ? "bg-white text-black rounded-br-sm font-medium"
                    : "bg-[#1a1a1c] text-white/95 border border-white/[0.08] rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
              {msg.action && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(msg.action!.to);
                  }}
                  className="mt-1.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white hover:text-black text-[11px] font-medium text-white transition-colors"
                >
                  {msg.action.label}
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}

          {typing && (
            <div className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-2xl bg-[#1a1a1c] border border-white/[0.08] text-xs text-[#86868b]">
              <span className="animate-pulse">CPT is typing...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts — scrollbar hidden for clean look */}
        <div className="px-3 py-2 border-t border-white/[0.08] bg-black/70 flex gap-1.5 overflow-x-auto flex-shrink-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => askQuestion(prompt)}
              className="flex-shrink-0 px-3 py-1 rounded-full bg-white/[0.08] hover:bg-white hover:text-black text-[11px] text-white/90 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 p-3 bg-black border-t border-white/[0.1] flex-shrink-0"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about services, tech, price..."
            aria-label="Ask CPT AI a question"
            className="flex-1 min-w-0 h-10 px-3.5 rounded-full bg-[#1a1a1c] border border-white/[0.12] text-base sm:text-sm text-white placeholder:text-[#86868b] focus:outline-none focus:border-white/35"
          />
          <button
            type="submit"
            aria-label="Send question"
            disabled={!input.trim() || typing}
            className="w-10 h-10 rounded-full bg-white text-black hover:bg-[#e5e5e7] disabled:opacity-40 flex items-center justify-center transition-colors flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
