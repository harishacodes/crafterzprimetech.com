import { m } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative py-16 md:py-28 bg-[#f5f5f7] text-[#1d1d1f] border-t border-black/[0.08] overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-semibold text-[#1d1d1f] tracking-tight leading-[1.08] sm:leading-[1.06] mb-4 sm:mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-[#6e6e73] text-base sm:text-lg md:text-xl mb-7 md:mb-10 leading-relaxed max-w-2xl mx-auto">
            Let's discuss your project and explore how we can help you achieve
            your goals. Get in touch with our team for a free consultation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <m.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link to="/enquiry">
                <Button
                  size="lg"
                  className="bg-[#1d1d1f] text-white hover:bg-black rounded-full px-8 h-12 text-sm font-medium shadow-[0_8px_24px_rgba(0,0,0,0.14)]"
                >
                  Start Your Project
                </Button>
              </Link>
            </m.div>
            <m.div whileHover={{ x: 3 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 py-2 text-[#1d1d1f] hover:text-[#6e6e73] text-base font-medium group transition-colors"
              >
                Contact Us
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </m.div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
