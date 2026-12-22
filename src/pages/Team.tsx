import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/sections/CTASection";
import { m } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Team = () => {
  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Our Team"
          description="Meet the experts at Crafterz Prime Tech — a multidisciplinary team crafting scalable, high-impact web, mobile, cloud, and AI products."
          path="/team"
          keywords="Crafterz Prime Tech team, engineering experts, software studio team"
        />
        {/* Hero */}
        <section className="relative min-h-[calc(100svh-4rem)] flex items-center py-12 md:py-16 bg-black text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <m.p
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-4"
              >
                Our Team
              </m.p>
              <m.h1
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-3xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-5 sm:mb-6"
              >
                Meet the Experts.
              </m.h1>
              <m.p
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-[#86868b] text-base sm:text-lg md:text-xl leading-relaxed"
              >
                Our diverse team of talented professionals brings together expertise
                to craft scalable, high-impact digital products.
              </m.p>
            </div>
          </div>
        </section>

        {/* Join Us — Crisp White Stage */}
        <section className="py-14 md:py-24 bg-white text-[#1d1d1f] border-t border-black/[0.08]">
          <div className="container mx-auto px-4">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="max-w-2xl mx-auto text-center"
            >
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-[#1d1d1f] mb-4">
                Want to Join Our Team?
              </h2>
              <p className="text-[#6e6e73] mb-8 text-lg">
                We're always looking for talented individuals who share our passion
                for technology and innovation. Reach out to connect with our team.
              </p>
              <m.div
                className="inline-block"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 py-2 text-[#1d1d1f] hover:text-[#6e6e73] text-base font-medium group transition-colors"
                >
                  Get in Touch
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </m.div>
            </m.div>
          </div>
        </section>

        <CTASection />
      </MotionProvider>
    </Layout>
  );
};

export default Team;
