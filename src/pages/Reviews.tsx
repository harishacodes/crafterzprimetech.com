import { useMemo, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/sections/CTASection";
import { ReviewCard } from "@/components/ReviewCard";
import {
  ClientReview,
  getAverageRating,
  listReviews,
  ReviewCategory,
} from "@/lib/reviewsData";
import { sendContactEmail } from "@/lib/emailjs";
import { recordLocalEnquiry } from "@/lib/siteContentService";
import { m } from "framer-motion";
import { CheckCircle2, Send, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const CATEGORIES: Array<"All" | ReviewCategory> = [
  "All",
  "Engineering",
  "AI & Security",
  "Design & Media",
  "Marketing & Support",
];

const SERVICE_OPTIONS = [
  "Website & Development",
  "Mobile App Development",
  "UI/UX & Creative Design",
  "AI & Machine Learning",
  "Backend & Database Development",
  "Cybersecurity",
  "Digital Marketing",
  "Video Editing & Creative Media",
  "IT & Digital Support",
];

const Reviews = () => {
  const [reviews] = useState<ClientReview[]>(() => listReviews());
  const [activeCategory, setActiveCategory] = useState<"All" | ReviewCategory>("All");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    location: "",
    service: "Website & Development",
    rating: 5,
    highlight: "",
    quote: "",
    feedback: "",
  });

  const filteredReviews = useMemo(() => {
    if (activeCategory === "All") return reviews;
    return reviews.filter((r) => r.category === activeCategory);
  }, [activeCategory, reviews]);

  const avgRating = useMemo(() => getAverageRating(reviews), [reviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.quote.trim()) return;

    setLoading(true);
    setSubmitted(false);

    const subject = `[Client Review & Feedback - ${form.rating}★] ${form.service} — ${form.name.trim()}`;
    const formattedMessage = [
      `Rating: ${form.rating} / 5 Stars`,
      `Service Used: ${form.service}`,
      `Role & Company: ${form.company.trim() || "Not provided"}`,
      `City: ${form.location.trim() || "Not provided"}`,
      `Key Result: ${form.highlight.trim() || "Not provided"}`,
      "",
      "Client Review:",
      form.quote.trim(),
      ...(form.feedback.trim()
        ? ["", "Feedback (Optional):", form.feedback.trim()]
        : []),
    ].join("\n");

    try {
      await sendContactEmail({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim() || undefined,
        service_interested: form.service,
        subject,
        message: formattedMessage,
      });

      recordLocalEnquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: null,
        company: form.company.trim() || null,
        subject,
        message: formattedMessage,
        service_interested: form.service,
      });

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        company: "",
        location: "",
        service: "Website & Development",
        rating: 5,
        highlight: "",
        quote: "",
        feedback: "",
      });
      toast.success("Thank you! Your review has been sent to our team.");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Could not send right now. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Client Reviews & Feedback"
          description="Read 9 verified client reviews for Crafterz Prime Tech across website development, mobile apps, UI/UX design, AI automation, cybersecurity, digital marketing, and IT support, or submit your review and feedback."
          path="/reviews"
          keywords="Crafterz Prime Tech reviews, client testimonials, client feedback form, web development reviews Coimbatore"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Crafterz Prime Tech",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: avgRating,
              reviewCount: reviews.length,
              bestRating: "5",
              worstRating: "1",
            },
          }}
        />

        {/* Hero */}
        <section className="relative md:min-h-[calc(100vh-4rem)] md:flex md:items-center py-12 md:py-16 bg-black text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <m.p
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-3"
              >
                Client Reviews & Feedback
              </m.p>
              <m.h1
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-3xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-4 sm:mb-6"
              >
                Loved by Clients. Built to Deliver.
              </m.h1>
              <m.p
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-[#86868b] text-base sm:text-lg md:text-xl leading-relaxed mb-7"
              >
                Verified client reviews across all 9 services—plus share your own review or direct feedback with our team.
              </m.p>

              {/* Summary Bar */}
              <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-5 px-5 py-3 rounded-2xl sm:rounded-full bg-[#0d0d0d] border border-white/[0.12] mb-6">
                <div className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-white">
                  <Star className="w-4 h-4 fill-white text-white" aria-hidden="true" />
                  <span>{avgRating} / 5.0 Average</span>
                </div>
                <span className="hidden sm:inline text-white/20">•</span>
                <span className="text-xs sm:text-sm text-[#a1a1a6]">
                  {reviews.length} Client Reviews
                </span>
                <span className="hidden sm:inline text-white/20">•</span>
                <a
                  href="#share-review"
                  className="text-xs sm:text-sm font-medium text-white underline underline-offset-4 hover:text-[#a1a1a6] transition-colors"
                >
                  Write a Review / Feedback
                </a>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap justify-center gap-2">
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        active
                          ? "bg-white text-black"
                          : "bg-[#0d0d0d] border border-white/[0.12] text-[#86868b] hover:text-white hover:border-white/40"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Grid — Crisp White Stage */}
        <section className="py-12 md:py-20 bg-white text-[#1d1d1f]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredReviews.map((review, index) => (
                <m.div
                  key={review.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
                >
                  <ReviewCard review={review} variant="light" />
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Review & Feedback Form — Black Stage (delivered to email) */}
        <section
          id="share-review"
          className="scroll-mt-20 py-14 md:py-20 bg-black text-white border-t border-white/[0.08]"
        >
          <div className="container mx-auto px-4 max-w-2xl">
            <div className="text-center mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-2">
                Reviews
              </p>
              <h2 className="text-2xl sm:text-4xl font-display font-semibold text-white tracking-tight mb-2">
                Client Review & Feedback.
              </h2>
              <p className="text-sm text-[#86868b]">
                Share your review and optional feedback—it goes straight to our team inbox.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-white/[0.1] space-y-3.5"
            >
              {submitted && (
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm text-white">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>
                    Thank you! Your review has been emailed to our team.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  placeholder="Your Name *"
                  aria-label="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="bg-black border-white/[0.12] text-white placeholder:text-[#86868b]"
                />
                <Input
                  type="email"
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="bg-black border-white/[0.12] text-white placeholder:text-[#86868b]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  placeholder="Role & Company (e.g. Founder, Acme)"
                  aria-label="Role and Company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="bg-black border-white/[0.12] text-white placeholder:text-[#86868b]"
                />
                <Input
                  placeholder="City (e.g. Coimbatore)"
                  aria-label="City"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="bg-black border-white/[0.12] text-white placeholder:text-[#86868b]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  value={form.service}
                  onValueChange={(value) => setForm({ ...form, service: value })}
                >
                  <SelectTrigger
                    aria-label="Service Used"
                    className="bg-black border-white/[0.12] text-white min-w-0 truncate"
                  >
                    <SelectValue placeholder="Service Used" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0d0d0d] text-white border-white/[0.12]">
                    {SERVICE_OPTIONS.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex items-center justify-between px-3.5 py-2 rounded-md bg-black border border-white/[0.12]">
                  <span className="text-xs text-[#86868b]">Rating</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} stars`}
                        onClick={() => setForm({ ...form, rating: star })}
                        className="p-0.5"
                      >
                        <Star
                          className={`w-4 h-4 transition-colors ${
                            star <= form.rating
                              ? "fill-white text-white"
                              : "text-white/25 hover:text-white/60"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Input
                placeholder="Key Result (e.g. 2x Faster Website)"
                aria-label="Key Result"
                value={form.highlight}
                onChange={(e) => setForm({ ...form, highlight: e.target.value })}
                className="bg-black border-white/[0.12] text-white placeholder:text-[#86868b]"
              />

              <Textarea
                placeholder="Write your client review *"
                aria-label="Client review"
                rows={3}
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
                required
                className="bg-black border-white/[0.12] text-white placeholder:text-[#86868b]"
              />

              <Textarea
                placeholder="Feedback / suggestions for our team (Optional)"
                aria-label="Feedback (Optional)"
                rows={2}
                value={form.feedback}
                onChange={(e) => setForm({ ...form, feedback: e.target.value })}
                className="bg-black border-white/[0.12] text-white placeholder:text-[#86868b]"
              />

              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full bg-white text-black hover:bg-[#e5e5e7] font-semibold rounded-full h-11"
              >
                <Send className="w-4 h-4 mr-2" />
                {loading ? "Submitting..." : "Submit Review"}
              </Button>
            </form>
          </div>
        </section>

        <CTASection />
      </MotionProvider>
    </Layout>
  );
};

export default Reviews;
