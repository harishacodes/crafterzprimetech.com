import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import {
  Code,
  Smartphone,
  Palette,
  BrainCircuit,
  Database,
  Shield,
  TrendingUp,
  Video,
  Headphones,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ServiceImage } from "@/components/ServiceImage";

const services = [
  {
    icon: Code,
    title: "Website & Development",
    description:
      "Websites, web applications, full-stack, e-commerce, landing pages, custom software, and API integrations.",
    highlights: ["Website Development", "E-commerce", "Full Stack", "API Integration"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#web",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native Android & iOS apps, cross-platform builds, Progressive Web Apps (PWA), and ongoing support.",
    highlights: ["Android & iOS", "Cross-Platform", "PWA", "App Support"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#mobile",
  },
  {
    icon: Palette,
    title: "UI/UX & Creative Design",
    description:
      "Website & mobile UI design, wireframing, prototyping, graphic design, and branding & logo creation.",
    highlights: ["UI/UX Design", "Prototyping", "Graphic Design", "Branding & Logos"],
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#design",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "AI-powered apps, chatbot development, generative AI, automation workflows, and data visualization.",
    highlights: ["AI Chatbots", "Generative AI", "ML Solutions", "AI Automation"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#ai",
  },
  {
    icon: Database,
    title: "Backend & Database Development",
    description:
      "Robust backend engineering, REST APIs, database architecture, MongoDB, MySQL, and system integrations.",
    highlights: ["REST APIs", "Database Design", "MongoDB & MySQL", "System Integration"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#backend",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Website & application security, auditing, vulnerability assessment, data protection, and secure auth.",
    highlights: ["Security Audits", "Vulnerability Testing", "Data Protection", "Secure Auth"],
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#security",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Search engine optimization (SEO), Google Ads, social media marketing, content, and brand growth.",
    highlights: ["SEO", "Google Ads", "Social Media", "Brand Promotion"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afbe65ae8364?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#marketing",
  },
  {
    icon: Video,
    title: "Video Editing & Creative Media",
    description:
      "Professional video editing, Reels & Shorts, promotional videos, motion graphics, and AI video creation.",
    highlights: ["Reels & Shorts", "Promo Videos", "Motion Graphics", "AI Video"],
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#video",
  },
  {
    icon: Headphones,
    title: "IT & Digital Support",
    description:
      "Data entry & processing, business automation, technical support, website maintenance, and IT consulting.",
    highlights: ["Business Automation", "Data Processing", "Maintenance", "IT Consulting"],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=75&w=800&h=600&auto=format&fit=crop",
    href: "/services#support",
  },
];

export function ServicesPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  return (
    <section className="py-14 md:py-28 bg-white text-[#1d1d1f] border-b border-black/[0.08] overflow-x-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl mb-8 md:mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6e6e73] mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-semibold tracking-tight text-[#1d1d1f] mb-3 sm:mb-4">
            Our Core Services.
          </h2>
          <p className="text-base sm:text-lg text-[#6e6e73] leading-relaxed">
            Nine specialized divisions covering engineering, design, AI,
            marketing, media, and ongoing digital operations.
          </p>
        </m.div>

        {/* Interactive Feature Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center">
          {/* Left Interactive Selector List */}
          <div className="lg:col-span-5 min-w-0 w-full divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {services.map((service, index) => {
              const isSelected = index === activeIndex;
              return (
                <m.button
                  key={service.title}
                  type="button"
                  aria-pressed={isSelected}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="relative w-full text-left py-3.5 pl-3 transition-colors group"
                >
                  {isSelected && (
                    <m.span
                      initial={{ scaleY: 0, opacity: 0 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-2.5 bottom-2.5 w-0.5 origin-top rounded-full bg-[#1d1d1f]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-3 sm:gap-4 min-w-0">
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                      <service.icon
                        className={`w-4 h-4 flex-shrink-0 transition-transform duration-300 ${
                          isSelected
                            ? "text-[#1d1d1f] scale-110"
                            : "text-[#6e6e73] group-hover:text-[#1d1d1f]"
                        }`}
                      />
                      <span
                        className={`text-sm sm:text-base md:text-lg font-display font-semibold transition-colors truncate ${
                          isSelected
                            ? "text-[#1d1d1f]"
                            : "text-[#6e6e73] group-hover:text-[#1d1d1f]"
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 flex-shrink-0 transition-all ${
                        isSelected
                          ? "text-[#1d1d1f] translate-x-0.5"
                          : "text-[#6e6e73] opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <m.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed mt-2 pl-7 overflow-hidden"
                      >
                        {service.description}
                      </m.p>
                    )}
                  </AnimatePresence>
                </m.button>
              );
            })}
          </div>

          {/* Right Large Visual Canvas */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 min-w-0 w-full"
          >
            <div className="relative w-full max-w-full rounded-2xl sm:rounded-[28px] overflow-hidden bg-[#f5f5f7] border border-black/[0.08] shadow-[0_16px_48px_rgba(0,0,0,0.08)] aspect-[4/3]">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeService.title}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <ServiceImage
                    src={activeService.image}
                    alt={`${activeService.title} — ${activeService.description}`}
                    title={activeService.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
                  <m.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.06 }}
                    className="absolute bottom-3.5 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 md:bottom-8 md:left-8 md:right-8 text-white"
                  >
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/85 mb-1 sm:mb-2">
                      {String(activeIndex + 1).padStart(2, "0")} / 0{services.length}
                    </p>
                    <h3 className="text-lg sm:text-2xl md:text-3xl font-display font-semibold mb-2 sm:mb-3">
                      {activeService.title}
                    </h3>
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2.5 sm:mb-4">
                      {activeService.highlights.map((item) => (
                        <span
                          key={item}
                          className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/15 backdrop-blur-sm text-[10px] sm:text-[11px] font-medium text-white"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={activeService.href}
                      className="inline-flex items-center gap-1 py-0.5 sm:py-1 text-xs sm:text-sm font-medium text-white hover:underline group"
                    >
                      Explore {activeService.title}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </m.div>
                </m.div>
              </AnimatePresence>
            </div>
          </m.div>
        </div>

        {/* Bottom Link */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-12 text-center md:text-left"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 py-1 text-base font-medium text-[#1d1d1f] hover:underline group"
          >
            View All 9 Services
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </m.div>
      </div>
    </section>
  );
}
