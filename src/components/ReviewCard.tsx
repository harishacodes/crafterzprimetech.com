import { Star } from "lucide-react";
import { ClientReview } from "@/lib/reviewsData";

interface ReviewCardProps {
  review: ClientReview;
  variant?: "light" | "dark";
}

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export function ReviewCard({ review, variant = "light" }: ReviewCardProps) {
  const isDark = variant === "dark";

  return (
    <article
      className={`h-full flex flex-col justify-between p-5 sm:p-6 rounded-2xl border transition-colors ${
        isDark
          ? "bg-[#0d0d0d] text-white border-white/[0.1] hover:border-white/30"
          : "bg-[#f5f5f7] text-[#1d1d1f] border-black/[0.07] hover:border-black/25"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div
            className="inline-flex items-center gap-0.5"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, idx) => (
              <Star
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx < review.rating
                    ? isDark
                      ? "fill-white text-white"
                      : "fill-[#1d1d1f] text-[#1d1d1f]"
                    : isDark
                    ? "text-white/25"
                    : "text-black/20"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
              isDark
                ? "bg-white/10 text-white"
                : "bg-white text-[#1d1d1f] border border-black/[0.08]"
            }`}
          >
            {review.highlight}
          </span>
        </div>

        <p
          className={`text-xs sm:text-sm leading-relaxed mb-5 ${
            isDark ? "text-[#d1d1d6]" : "text-[#424245]"
          }`}
        >
          "{review.quote}"
        </p>
      </div>

      <div
        className={`pt-4 border-t flex items-center justify-between gap-3 ${
          isDark ? "border-white/[0.08]" : "border-black/[0.08]"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-display font-bold flex-shrink-0 ${
              isDark ? "bg-white text-black" : "bg-[#1d1d1f] text-white"
            }`}
            aria-hidden="true"
          >
            {getInitials(review.name)}
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-display font-semibold truncate">
              {review.name}
            </p>
            <p
              className={`text-[11px] truncate ${
                isDark ? "text-[#86868b]" : "text-[#6e6e73]"
              }`}
            >
              {review.role}, {review.company}
            </p>
          </div>
        </div>
        <span
          className={`text-[10px] font-medium uppercase tracking-wider flex-shrink-0 ${
            isDark ? "text-[#86868b]" : "text-[#6e6e73]"
          }`}
        >
          {review.location}
        </span>
      </div>
    </article>
  );
}
