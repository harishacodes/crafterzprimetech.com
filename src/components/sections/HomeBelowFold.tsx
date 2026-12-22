import { m } from "framer-motion";
import { ShieldCheck, Zap, Layers, Clock } from "lucide-react";
import { MotionProvider } from "@/components/MotionProvider";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { WhoWeHelpSection } from "@/components/sections/WhoWeHelpSection";
import { FreeAuditSection } from "@/components/sections/FreeAuditSection";
import { ReviewsPreviewSection } from "@/components/sections/ReviewsPreviewSection";
import { CTASection } from "@/components/sections/CTASection";

const commitments = [
  {
    icon: Zap,
    title: "Speed & Performance First",
    description:
      "Every website and application is engineered for rapid load times, clean Core Web Vitals, and smooth mobile responsiveness.",
  },
  {
    icon: Layers,
    title: "End-to-End Execution",
    description:
      "From UI/UX wireframes and full-stack databases to AI chatbots, SEO, and promotional video edits—everything under one roof.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description:
      "Built-in vulnerability checks, secure authentication, clean code architecture, and dependable post-launch maintenance.",
  },
  {
    icon: Clock,
    title: "24-Hour Response SLA",
    description:
      "Transparent milestone updates, direct WhatsApp & email communication, and rapid turnarounds tailored to your timeline.",
  },
];

export default function HomeBelowFold() {
  return (
    <MotionProvider>
      <ServicesPreview />

      <WhoWeHelpSection />

      {/* Why Crafterz Prime Tech — Black Stage */}
      <section className="relative py-24 md:py-32 bg-black text-white overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-3">
              Why Choose Us
            </p>
            <h2 className="text-4xl md:text-6xl font-display font-semibold text-white mb-4">
              Built for Real Growth.
            </h2>
            <p className="text-[#86868b] text-lg">
              Focused engineering, sharp creative direction, and reliable long-term digital support.
            </p>
          </m.div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {commitments.map((item, index) => (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="p-7 rounded-2xl bg-[#0d0d0d] border border-white/[0.1] hover:border-white/30 transition-colors"
              >
                <item.icon className="w-6 h-6 text-white mb-5" aria-hidden="true" />
                <h3 className="font-display font-semibold text-white text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#86868b] leading-relaxed">
                  {item.description}
                </p>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsPreviewSection />

      <FreeAuditSection />

      <CTASection />
    </MotionProvider>
  );
}
