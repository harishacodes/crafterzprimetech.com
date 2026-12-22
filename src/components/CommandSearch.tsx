import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ArrowRight } from "lucide-react";
import { listServices } from "@/lib/siteContentService";

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
}

interface SearchEntry {
  title: string;
  subtitle: string;
  path: string;
  keywords: string;
}

const staticPages: SearchEntry[] = [
  { title: "Home", subtitle: "Overview & Core Capabilities", path: "/", keywords: "home studio agency" },
  { title: "About Us", subtitle: "Mission, Vision & Values", path: "/about", keywords: "about mission vision values" },
  { title: "All Services", subtitle: "Explore 9 Digital Divisions", path: "/services", keywords: "services all" },
  { title: "Pricing & Estimator", subtitle: "Packages & Project Timeline Estimator", path: "/pricing", keywords: "pricing cost estimator quote timeline" },
  { title: "Team", subtitle: "Meet Our Studio", path: "/team", keywords: "team experts join" },
  { title: "Client Reviews", subtitle: "9 Verified Reviews & Client Ratings", path: "/reviews", keywords: "reviews testimonials feedback rating clients" },
  { title: "FAQ", subtitle: "Answers on Timelines, SEO & NDA", path: "/faq", keywords: "faq help support nda payment" },
  { title: "Contact Us", subtitle: "Email, Phone, WhatsApp & Address", path: "/contact", keywords: "contact email phone whatsapp coimbatore" },
  { title: "Start a Project", subtitle: "Quick Project Enquiry Form", path: "/enquiry", keywords: "enquiry quote start project" },
];

export default function CommandSearch({ open, onClose }: CommandSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const entries = useMemo<SearchEntry[]>(() => {
    const services = listServices().map((s) => ({
      title: s.title,
      subtitle: s.features.slice(0, 3).join(" • "),
      path: `/services#${s.id}`,
      keywords: `${s.title} ${s.description} ${s.features.join(" ")}`.toLowerCase(),
    }));
    return [...services, ...staticPages];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 8);
    return entries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.includes(q)
      )
      .slice(0, 8);
  }, [entries, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick site search"
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#0d0d0d] border border-white/[0.15] shadow-2xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.1]">
          <Search className="w-4 h-4 text-[#86868b] flex-shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, pricing, SEO, Reels, AI..."
            aria-label="Search site pages and services"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-[#86868b] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-[#86868b] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#86868b]">
              No matching services or pages found.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.path + item.title}
                type="button"
                onClick={() => handleSelect(item.path)}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-white/[0.08] transition-colors group"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#86868b] truncate">
                    {item.subtitle}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#86868b] group-hover:text-white group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
