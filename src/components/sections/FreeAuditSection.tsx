import { useState } from "react";
import { m } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sendContactEmail } from "@/lib/emailjs";
import { recordLocalEnquiry } from "@/lib/siteContentService";
import { toast } from "sonner";

export function FreeAuditSection() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setDone(false);

    try {
      await sendContactEmail({
        name: "Website Audit Request",
        email,
        subject: `Free Website & SEO Audit: ${url}`,
        message: `Requested a free Speed, UI/UX & SEO audit for: ${url}`,
        service_interested: "Website & Development",
      });

      recordLocalEnquiry({
        name: "Website Audit Request",
        email,
        phone: null,
        company: null,
        subject: `Free Website & SEO Audit: ${url}`,
        message: `Requested a free Speed, UI/UX & SEO audit for: ${url}`,
        service_interested: "Website & Development",
      });

      toast.success("Audit request received! We'll email your report within 24 hours.");
      setUrl("");
      setEmail("");
      setDone(true);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not send request. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-20 bg-white text-[#1d1d1f] border-t border-black/[0.08]">
      <div className="container mx-auto px-4">
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mx-auto p-6 sm:p-10 rounded-3xl bg-[#f5f5f7] border border-black/[0.08]"
        >
          <div className="text-center max-w-2xl mx-auto mb-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/[0.08] text-[11px] font-semibold uppercase tracking-widest text-[#1d1d1f] mb-3">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Free 24-Hour Review
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-semibold tracking-tight text-[#1d1d1f] mb-2">
              Already Have a Website?
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73]">
              Drop your URL and get a free speed, UI/UX, and SEO improvement checklist from our engineers.
            </p>
          </div>

          {done ? (
            <div className="flex items-center justify-center gap-2.5 p-4 rounded-2xl bg-white border border-black/10 text-sm text-[#1d1d1f] max-w-lg mx-auto">
              <CheckCircle2 className="w-5 h-5 text-[#1d1d1f] flex-shrink-0" />
              <span>Audit queued! Check your inbox within 24 hours.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto"
            >
              <Input
                type="url"
                placeholder="https://yourwebsite.com *"
                aria-label="Your website URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                className="sm:col-span-5 h-11 bg-white border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73] rounded-full px-4 text-sm"
              />
              <Input
                type="email"
                placeholder="Your Email *"
                aria-label="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="sm:col-span-4 h-11 bg-white border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73] rounded-full px-4 text-sm"
              />
              <Button
                type="submit"
                disabled={loading}
                className="sm:col-span-3 h-11 rounded-full bg-[#1d1d1f] text-white hover:bg-black font-semibold text-xs sm:text-sm"
              >
                {loading ? "Sending..." : "Get Free Audit"}
              </Button>
            </form>
          )}
        </m.div>
      </div>
    </section>
  );
}
