import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/sections/CTASection";
import { m } from "framer-motion";
import { Target, Eye, Heart, Users, Rocket } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description:
      "We strive for excellence in every project, delivering solutions that exceed expectations.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "Our passion for technology drives us to stay ahead of industry trends and innovations.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We work closely with our clients, treating their success as our own.",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description:
      "We embrace new technologies and methodologies to deliver cutting-edge solutions.",
  },
];

const About = () => {
  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="About Us"
          description="Learn about Crafterz Prime Tech (CPT)'s mission, vision, and core values building transformative digital products for businesses worldwide."
          path="/about"
          keywords="about Crafterz Prime Tech, CPT, software engineering team, digital transformation agency, Coimbatore"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Crafterz Prime Tech (CPT)",
            alternateName: "CPT",
            description:
              "Mission, vision, and core values of Crafterz Prime Tech (CPT).",
          }}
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
                About Us
              </m.p>
              <m.h1
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-3xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-5 sm:mb-6"
              >
                Crafting the Future of Technology.
              </m.h1>
              <m.p
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-[#86868b] text-base sm:text-lg md:text-xl leading-relaxed"
              >
                We are a team of passionate technologists dedicated to building
                exceptional digital experiences that empower businesses to thrive
                in the digital age.
              </m.p>
            </div>
          </div>
        </section>

        {/* Mission & Vision — Pure Black */}
        <section className="py-14 md:py-24 bg-black text-white border-t border-white/[0.08]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <m.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-[28px] bg-[#0d0d0d] border border-white/[0.1] hover:border-white/30 transition-colors"
              >
                <Target className="w-7 h-7 text-white mb-6" />
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-white mb-4">
                  Our Mission
                </h2>
                <p className="text-[#86868b] leading-relaxed">
                  To empower businesses with innovative technology solutions that
                  drive growth, enhance efficiency, and create meaningful digital
                  experiences. We believe in building lasting partnerships with
                  our clients, understanding their unique challenges, and
                  delivering solutions that truly make a difference.
                </p>
              </m.div>

              <m.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-[28px] bg-[#0d0d0d] border border-white/[0.1] hover:border-white/30 transition-colors"
              >
                <Eye className="w-7 h-7 text-white mb-6" />
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-white mb-4">
                  Our Vision
                </h2>
                <p className="text-[#86868b] leading-relaxed">
                  To be the global leader in digital transformation, recognized
                  for our innovation, quality, and commitment to client success.
                  We envision a future where technology seamlessly integrates with
                  business processes, enabling organizations to achieve their full
                  potential.
                </p>
              </m.div>
            </div>
          </div>
        </section>

        {/* Values — Pure Black */}
        <section className="py-14 md:py-28 bg-black text-white border-t border-white/[0.08]">
          <div className="container mx-auto px-4">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="text-center mb-10 md:mb-16"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-3">
                Our Values
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-white">
                What Drives Us.
              </h2>
            </m.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
              {values.map((value, index) => (
                <m.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="p-6 sm:p-8 rounded-2xl sm:rounded-[24px] bg-[#0d0d0d] border border-white/[0.1] hover:border-white/30 transition-colors"
                >
                  <value.icon className="w-6 h-6 text-white mb-5" />
                  <h3 className="text-xl font-display font-semibold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-[#86868b] text-sm leading-relaxed">
                    {value.description}
                  </p>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </MotionProvider>
    </Layout>
  );
};

export default About;
