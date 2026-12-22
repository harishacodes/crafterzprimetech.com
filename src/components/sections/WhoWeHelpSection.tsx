import { m } from "framer-motion";
import { Rocket, ShoppingBag, Store, Video, Building2 } from "lucide-react";

const industries = [
  {
    icon: Rocket,
    title: "Startups & SaaS",
    detail: "MVPs, full-stack web apps & AI products built to scale fast.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Brands",
    detail: "High-converting storefronts, payments & retention marketing.",
  },
  {
    icon: Store,
    title: "Local Businesses",
    detail: "Modern websites, Google Ads, local SEO & WhatsApp automation.",
  },
  {
    icon: Video,
    title: "Creators & Media",
    detail: "Reels, Shorts, promo edits, thumbnails & personal branding.",
  },
  {
    icon: Building2,
    title: "Growing Enterprises",
    detail: "Custom software, security hardening & managed IT operations.",
  },
];

export function WhoWeHelpSection() {
  return (
    <section className="py-16 md:py-20 bg-[#f5f5f7] text-[#1d1d1f] border-b border-black/[0.08]">
      <div className="container mx-auto px-4">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-10 md:mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6e6e73] mb-2">
            Who We Help
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight text-[#1d1d1f]">
            Tailored for Every Stage.
          </h2>
        </m.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {industries.map((item, idx) => (
            <m.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="p-5 rounded-2xl bg-white border border-black/[0.07] hover:border-black/20 transition-colors"
            >
              <item.icon className="w-5 h-5 text-[#1d1d1f] mb-3" aria-hidden="true" />
              <h3 className="font-display font-semibold text-sm text-[#1d1d1f] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs text-[#6e6e73] leading-relaxed">
                {item.detail}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
