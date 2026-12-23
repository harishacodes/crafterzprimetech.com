import { useMemo, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/sections/CTASection";
import { m } from "framer-motion";
import { Check, LineChart, Palette, Code, Zap, ChevronRight, Search, X } from "lucide-react";
import { ServiceImage } from "@/components/ServiceImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { listServices } from "@/lib/siteContentService";

const SERVICE_GROUPS: { label: string; ids: string[] }[] = [
  { label: "All", ids: [] },
  { label: "Engineering", ids: ["web", "mobile", "backend"] },
  { label: "AI & Security", ids: ["ai", "security"] },
  { label: "Design & Media", ids: ["design", "video"] },
  { label: "Marketing & Support", ids: ["marketing", "support"] },
];

const process = [
  {
    icon: LineChart,
    title: "Discovery",
    description:
      "We start by understanding your business, goals, and challenges through in-depth consultations.",
    deliverables: ["Project Scope Document", "Architecture & Tech Plan", "Milestone Timeline"],
  },
  {
    icon: Palette,
    title: "Design",
    description:
      "Our designers create intuitive, beautiful interfaces that align with your brand and user needs.",
    deliverables: ["Wireframes & User Flows", "UI Design System", "Interactive Figma Prototype"],
  },
  {
    icon: Code,
    title: "Development",
    description:
      "Our engineers build robust, scalable solutions using modern technologies and best practices.",
    deliverables: ["Clean Production Code", "Staging Preview Link", "QA & Security Hardening"],
  },
  {
    icon: Zap,
    title: "Launch & Support",
    description:
      "We deploy your solution and provide ongoing support to ensure continuous success.",
    deliverables: ["Production Deployment", "On-Page SEO & Analytics", "Source Code Handover"],
  },
];

const Services = () => {
  const services = useMemo(() => listServices(), []);
  const [activeGroup, setActiveGroup] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProcess, setActiveProcess] = useState(0);

  const filteredServices = useMemo(() => {
    const group = SERVICE_GROUPS.find((g) => g.label === activeGroup);
    const q = searchQuery.trim().toLowerCase();

    return services.filter((service) => {
      const matchesGroup =
        !group || group.ids.length === 0 || group.ids.includes(service.id);
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [services, activeGroup, searchQuery]);

  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Services — Web, Mobile, AI, Marketing & IT Solutions"
          description="Website & development, mobile app development, UI/UX & creative design, AI & ML, backend & databases, cybersecurity, digital marketing, video editing, and IT support."
          path="/services"
          keywords="website development, mobile app development, UI UX design, AI machine learning, backend database, cybersecurity, digital marketing SEO, video editing, IT support"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Crafterz Prime Tech Services",
            itemListElement: services.map((s, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: s.title,
              description: s.description,
            })),
          }}
        />
        {/* Hero */}
        <section className="relative pt-8 pb-10 md:pt-12 md:pb-14 bg-black text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <m.p
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-3"
              >
                Our Services
              </m.p>
              <m.h1
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-3xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-4"
              >
                Comprehensive Digital Solutions.
              </m.h1>
              <m.p
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-[#86868b] text-base sm:text-lg md:text-xl leading-relaxed"
              >
                From concept to deployment, we offer end-to-end services to bring
                your digital vision to life with excellence and innovation.
              </m.p>
            </div>

            {/* Search & Group Filter */}
            <div className="max-w-3xl mx-auto mt-7 space-y-4">
              <div className="relative max-w-md mx-auto">
                <Search
                  className="w-4 h-4 text-[#86868b] absolute left-4 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  aria-label="Search services"
                  placeholder="Search services (e.g. SEO, React, Reels, MongoDB)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 h-10 rounded-full bg-[#0d0d0d] border-white/[0.14] text-sm text-white placeholder:text-[#86868b]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#86868b] hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {SERVICE_GROUPS.map((group) => {
                  const active = activeGroup === group.label;
                  return (
                    <button
                      key={group.label}
                      type="button"
                      onClick={() => setActiveGroup(group.label)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        active
                          ? "bg-white text-black"
                          : "bg-[#0d0d0d] border border-white/[0.12] text-[#86868b] hover:text-white hover:border-white/40"
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-5 max-w-5xl mx-auto">
              {filteredServices.map((s) => (
                <m.a
                  key={s.id}
                  href={`#${s.id}`}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-[#a1a1a6] hover:text-white hover:border-white/30 transition-colors"
                >
                  {s.title}
                </m.a>
              ))}
            </div>
          </div>
        </section>

        {/* Alternating Black & White Service Stages */}
        <section className="bg-black pb-20">
          <div className="container mx-auto px-4 space-y-8">
            {filteredServices.length === 0 ? (
              <div className="max-w-lg mx-auto text-center py-16 px-6 rounded-3xl bg-[#0d0d0d] border border-white/[0.1]">
                <p className="text-lg font-display font-semibold text-white mb-2">
                  No matching services found
                </p>
                <p className="text-sm text-[#86868b] mb-6">
                  Try another keyword or reset the category filter.
                </p>
                <Button
                  type="button"
                  onClick={() => {
                    setActiveGroup("All");
                    setSearchQuery("");
                  }}
                  className="bg-white text-black hover:bg-[#e5e5e7] rounded-full px-6"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              filteredServices.map((service, index) => {
              const isLight = index % 2 === 1;
              return (
                <m.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.48, ease: "easeOut" }}
                  className={`scroll-mt-24 rounded-2xl sm:rounded-[28px] p-5 sm:p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center ${
                    isLight
                      ? "bg-[#f5f5f7] text-[#1d1d1f]"
                      : "bg-[#0d0d0d] text-white border border-white/[0.1]"
                  }`}
                >
                  <div
                    className={`lg:col-span-6 min-w-0 w-full ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
                        isLight ? "text-[#6e6e73]" : "text-[#86868b]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold tracking-tight mb-3 sm:mb-4">
                      {service.title}
                    </h2>
                    <p
                      className={`text-base md:text-lg mb-8 leading-relaxed ${
                        isLight ? "text-[#6e6e73]" : "text-[#86868b]"
                      }`}
                    >
                      {service.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature, fIdx) => (
                        <m.li
                          key={feature}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: fIdx * 0.03 }}
                          className="flex items-center gap-2.5 text-sm"
                        >
                          <Check
                            className={`w-4 h-4 flex-shrink-0 ${
                              isLight ? "text-[#1d1d1f]" : "text-white"
                            }`}
                          />
                          <span>{feature}</span>
                        </m.li>
                      ))}
                    </ul>

                    <m.div
                      className="inline-block"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Link to={`/enquiry?service=${encodeURIComponent(service.title)}`}>
                        <Button
                          className={`rounded-full px-7 h-11 text-sm font-medium ${
                            isLight
                              ? "bg-[#1d1d1f] text-white hover:bg-black"
                              : "bg-white text-black hover:bg-[#e5e5e7]"
                          }`}
                        >
                          Get a Quote
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </m.div>
                  </div>

                  <div
                    className={`lg:col-span-6 min-w-0 w-full ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <m.div
                      whileHover={{ scale: 1.015 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="w-full max-w-full aspect-[4/3] rounded-2xl sm:rounded-[22px] overflow-hidden shadow-xl group"
                    >
                      <ServiceImage
                        src={service.image}
                        alt={`${service.title} — ${service.description}`}
                        title={service.title}
                        isLight={isLight}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
                      />
                    </m.div>
                  </div>
                </m.div>
              );
            })
            )}
          </div>
        </section>

        {/* Process — White Stage */}
        <section className="py-16 md:py-28 bg-white text-[#1d1d1f]">
          <div className="container mx-auto px-4">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="text-center max-w-2xl mx-auto mb-10 md:mb-16"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6e6e73] mb-3">
                Our Process
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight mb-4">
                How We Work.
              </h2>
              <p className="text-[#6e6e73]">
                Our proven methodology ensures successful project delivery every
                time.
              </p>
            </m.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((step, index) => {
                const isSelected = activeProcess === index;
                return (
                  <m.button
                    key={step.title}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveProcess(index)}
                    onMouseEnter={() => setActiveProcess(index)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    className={`text-left p-5 sm:p-7 rounded-2xl sm:rounded-[24px] border transition-all ${
                      isSelected
                        ? "bg-[#0d0d0d] text-white border-black shadow-xl"
                        : "bg-[#f5f5f7] text-[#1d1d1f] border-black/[0.06] hover:border-black/20"
                    }`}
                  >
                    <step.icon
                      className={`w-6 h-6 mb-5 ${isSelected ? "text-white" : "text-[#1d1d1f]"}`}
                    />
                    <p
                      className={`text-xs font-semibold mb-1 ${
                        isSelected ? "text-[#86868b]" : "text-[#6e6e73]"
                      }`}
                    >
                      0{index + 1}
                    </p>
                    <h3 className="text-xl font-display font-semibold mb-2">
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-4 ${
                        isSelected ? "text-[#a1a1a6]" : "text-[#6e6e73]"
                      }`}
                    >
                      {step.description}
                    </p>
                    <ul className="space-y-1.5 pt-3 border-t border-current/10">
                      {step.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs">
                          <Check className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </m.button>
                );
              })}
            </div>
          </div>
        </section>

        <CTASection />
      </MotionProvider>
    </Layout>
  );
};

export default Services;
