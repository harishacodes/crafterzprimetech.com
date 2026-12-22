import { useState } from "react";
import { m } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { ReviewCard } from "@/components/ReviewCard";
import { getAverageRating, listReviews } from "@/lib/reviewsData";

const PAGE_SIZE = 3;

export function ReviewsPreviewSection() {
  const [reviews] = useState(() => listReviews());
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(reviews.length / PAGE_SIZE);
  const visibleReviews = reviews.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );
  const avgRating = getAverageRating(reviews);

  return (
    <section className="py-16 md:py-24 bg-[#f5f5f7] text-[#1d1d1f] border-t border-black/[0.08]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#52525b] mb-2">
              Client Reviews
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-tight text-[#1d1d1f] mb-3">
              Proven by Real Results.
            </h2>
            <p className="text-sm sm:text-base text-[#52525b]">
              Feedback from founders and teams across our 9 web, mobile, AI, design, and marketing divisions.
            </p>
          </m.div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-black/[0.08] text-xs font-semibold text-[#1d1d1f]">
              <Star className="w-3.5 h-3.5 fill-[#1d1d1f] text-[#1d1d1f]" aria-hidden="true" />
              <span>
                {avgRating} / 5.0 • {reviews.length} Client Reviews
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous reviews"
                onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                className="w-9 h-9 rounded-full bg-white border border-black/[0.1] flex items-center justify-center text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next reviews"
                onClick={() => setPage((p) => (p + 1) % totalPages)}
                className="w-9 h-9 rounded-full bg-white border border-black/[0.1] flex items-center justify-center text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {visibleReviews.map((review, idx) => (
            <m.div
              key={review.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="h-full"
            >
              <ReviewCard review={review} variant="dark" />
            </m.div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1" aria-label="Review sets">
            {Array.from({ length: totalPages }, (_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show review set ${idx + 1}`}
                aria-pressed={page === idx}
                onClick={() => setPage(idx)}
                className="p-2 inline-flex items-center justify-center rounded-full"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    page === idx ? "w-7 bg-[#1d1d1f]" : "w-2 bg-black/25 hover:bg-black/45"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              to="/reviews#share-review"
              className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#52525b] hover:text-[#1d1d1f] transition-colors"
            >
              Share Review / Feedback
            </Link>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 py-1 text-sm sm:text-base font-medium text-[#1d1d1f] hover:underline group"
            >
              View All {reviews.length} Client Reviews
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
