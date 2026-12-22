import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/sections/CTASection";
import { m } from "framer-motion";
import { Check, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface PlanItem {
  name: string;
  tagline: string;
  timeline: string;
  serviceQuery: string;
  highlighted?: boolean;
  features: string[];
}

const packageCategories: { label: string; plans: PlanItem[] }[] = [
  {
    label: "Web & Apps",
    plans: [
      {
        name: "Business Website",
        tagline: "Landing pages & high-converting corporate sites",
        timeline: "5–7 Days Delivery",
        serviceQuery: "Website & Development",
        features: [
          "Responsive Mobile-First Website",
          "On-Page SEO & Fast Core Web Vitals",
          "Contact & Enquiry Form Integration",
          "Domain, Hosting & SSL Setup",
          "30 Days Post-Launch Support",
        ],
      },
      {
        name: "Full-Stack Product",
        tagline: "Custom web or cross-platform mobile application",
        timeline: "3–6 Weeks Delivery",
        serviceQuery: "Mobile App Development",
        highlighted: true,
        features: [
          "Custom Web App / Android & iOS Build",
          "REST APIs & MongoDB / MySQL Database",
          "Secure Auth & Admin Dashboard",
          "Payment & Third-Party Integrations",
          "90 Days Priority Support & Updates",
        ],
      },
      {
        name: "Enterprise Software",
        tagline: "Dedicated engineering for complex platforms",
        timeline: "Custom Roadmap",
        serviceQuery: "Backend & Database Development",
        features: [
          "Custom Software & E-commerce Architecture",
          "Scalable Backend & System Integration",
          "Progressive Web Apps (PWA)",
          "Automated Backups & Monitoring",
          "Dedicated Ongoing SLA Support",
        ],
      },
    ],
  },
  {
    label: "AI & Security",
    plans: [
      {
        name: "AI Chatbot & Automation",
        tagline: "Smart customer support & workflow automation",
        timeline: "1–2 Weeks Delivery",
        serviceQuery: "AI & Machine Learning",
        features: [
          "Custom AI Chatbot Integration",
          "Generative AI Prompt Workflows",
          "CRM / WhatsApp / Web Automation",
          "Usage Analytics & Tuning",
          "30 Days Optimization Support",
        ],
      },
      {
        name: "Custom AI & ML Suite",
        tagline: "AI-powered applications & predictive analytics",
        timeline: "4–8 Weeks Delivery",
        serviceQuery: "AI & Machine Learning",
        highlighted: true,
        features: [
          "Custom ML Models & LLM Pipelines",
          "Data Analytics & Visualization Dashboards",
          "Secure API Endpoints & Scaling",
          "Model Evaluation & Guardrails",
          "Priority Maintenance Retainer",
        ],
      },
      {
        name: "Security Hardening",
        tagline: "Full website & application security protection",
        timeline: "5–10 Days Audit",
        serviceQuery: "Cybersecurity",
        features: [
          "Security Auditing & Code Review",
          "Vulnerability Assessment",
          "Secure Authentication & RBAC",
          "Data Protection & Encryption Checks",
          "Detailed Remediation Report",
        ],
      },
    ],
  },
  {
    label: "Design & Media",
    plans: [
      {
        name: "Brand & UI/UX Kit",
        tagline: "Logo, graphic design & interactive prototypes",
        timeline: "1–2 Weeks Delivery",
        serviceQuery: "UI/UX & Creative Design",
        features: [
          "Branding & Logo Design",
          "Website or Mobile App UI Design",
          "Wireframing & Clickable Prototypes",
          "Social Media Graphic Templates",
          "Developer-Ready Figma Files",
        ],
      },
      {
        name: "Reels & Social Media",
        tagline: "Consistent short-form video edits for growth",
        timeline: "Monthly Retainer",
        serviceQuery: "Video Editing & Creative Media",
        highlighted: true,
        features: [
          "Reels & Shorts Editing",
          "Motion Graphics & Dynamic Captions",
          "Promotional Product Edits",
          "Social Media Creatives Pack",
          "48-Hour Turnaround Per Video",
        ],
      },
      {
        name: "Full Creative Studio",
        tagline: "Video production, AI video & complete branding",
        timeline: "Monthly Retainer",
        serviceQuery: "Video Editing & Creative Media",
        features: [
          "Professional & AI Video Creation",
          "High-Impact Promo & Ad Videos",
          "Dedicated Design & Video Editor",
          "Brand Consistency Guidelines",
          "Unlimited Revisions Per Sprint",
        ],
      },
    ],
  },
  {
    label: "Marketing & IT",
    plans: [
      {
        name: "SEO & Content Growth",
        tagline: "Organic search visibility & authority building",
        timeline: "Monthly Retainer",
        serviceQuery: "Digital Marketing",
        features: [
          "Technical & On-Page SEO",
          "Keyword Research & Content Marketing",
          "Search Console & Analytics Tracking",
          "Monthly Ranking & Traffic Reports",
          "Competitor & Backlink Strategy",
        ],
      },
      {
        name: "Performance Growth",
        tagline: "Google Ads, social media & lead generation",
        timeline: "Monthly Retainer",
        serviceQuery: "Digital Marketing",
        highlighted: true,
        features: [
          "Google Ads Campaign Management",
          "Social Media Marketing & Promotion",
          "Conversion-Focused Landing Pages",
          "A/B Ad Creative Testing",
          "Weekly ROI & Lead Reporting",
        ],
      },
      {
        name: "Managed IT & Ops",
        tagline: "Data processing, automation & site maintenance",
        timeline: "Monthly Retainer",
        serviceQuery: "IT & Digital Support",
        features: [
          "Website Maintenance & Uptime Checks",
          "Business Workflow Automation",
          "Accurate Data Entry & Processing",
          "Priority Technical Support",
          "Ongoing IT Consulting",
        ],
      },
    ],
  },
];

const estimatorServices = [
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

const estimatorScopes = [
  {
    id: "Starter",
    label: "Starter",
    note: "Focused single deliverable or MVP launch",
    deliverables: ["Core setup & responsive UI", "Essential integrations", "30-day launch support"],
    days: {
      "Website & Development": "5–7 Business Days",
      "Mobile App Development": "2–3 Weeks",
      "UI/UX & Creative Design": "5–7 Business Days",
      "AI & Machine Learning": "1–2 Weeks",
      "Backend & Database Development": "1–2 Weeks",
      Cybersecurity: "5–7 Business Days",
      "Digital Marketing": "1st Month Kickoff (7 Days Setup)",
      "Video Editing & Creative Media": "48–72 Hours / Edit",
      "IT & Digital Support": "2–4 Business Days Setup",
    } as Record<string, string>,
  },
  {
    id: "Standard",
    label: "Standard",
    note: "Complete multi-page / full-feature build",
    deliverables: ["Full custom architecture", "SEO / analytics / security setup", "60-day priority support"],
    days: {
      "Website & Development": "2–3 Weeks",
      "Mobile App Development": "4–6 Weeks",
      "UI/UX & Creative Design": "1–2 Weeks",
      "AI & Machine Learning": "2–4 Weeks",
      "Backend & Database Development": "2–3 Weeks",
      Cybersecurity: "1–2 Weeks",
      "Digital Marketing": "Monthly Growth Retainer",
      "Video Editing & Creative Media": "Monthly Reels & Promo Pack",
      "IT & Digital Support": "Monthly Managed Ops",
    } as Record<string, string>,
  },
  {
    id: "Full Suite",
    label: "Full Suite",
    note: "End-to-end scale, automation & dedicated team",
    deliverables: ["Custom scalable architecture", "Automation, AI & QA testing", "Dedicated ongoing SLA"],
    days: {
      "Website & Development": "4–6 Weeks",
      "Mobile App Development": "6–10 Weeks",
      "UI/UX & Creative Design": "2–4 Weeks",
      "AI & Machine Learning": "4–8 Weeks",
      "Backend & Database Development": "3–5 Weeks",
      Cybersecurity: "2–3 Weeks Deep Hardening",
      "Digital Marketing": "Full-Funnel Omni-Channel Growth",
      "Video Editing & Creative Media": "Dedicated Monthly Studio",
      "IT & Digital Support": "Full Business Automation + Support",
    } as Record<string, string>,
  },
];

const Pricing = () => {
  const [activeCategory, setActiveCategory] = useState(packageCategories[0].label);
  const [estService, setEstService] = useState(estimatorServices[0]);
  const [estScope, setEstScope] = useState(estimatorScopes[1].id);
  const [estUrgency, setEstUrgency] = useState<"Normal" | "Priority">("Normal");

  const currentGroup =
    packageCategories.find((c) => c.label === activeCategory) || packageCategories[0];
  const selectedScopeObj =
    estimatorScopes.find((s) => s.id === estScope) || estimatorScopes[1];
  const baseTimeline = selectedScopeObj.days[estService] || "2–4 Weeks";
  const estimatorSubject = `${estScope} ${estService} (${estUrgency} Timeline)`;

  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Pricing & Engagement Models"
          description="Flexible, scope-based engagement models across Web & Apps, AI & Security, Design & Video, and Digital Marketing & IT Support."
          path="/pricing"
          keywords="software development pricing, website package, digital marketing pricing, video editing retainer, Crafterz Prime Tech"
        />
        <section className="relative pt-14 pb-12 md:min-h-[calc(100vh-4rem)] md:flex md:items-center md:py-16 bg-black text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <m.p
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-3"
              >
                Pricing
              </m.p>
              <m.h1
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-4xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-4"
              >
                Flexible Engagement Models.
              </m.h1>
              <m.p
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-[#86868b] text-base md:text-xl leading-relaxed"
              >
                Transparent, scope-based engagements tailored to your timeline and goals.
              </m.p>

              {/* Category Tabs */}
              <div className="flex flex-wrap justify-center gap-2 mt-8">
                {packageCategories.map((cat) => {
                  const active = cat.label === activeCategory;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => setActiveCategory(cat.label)}
                      className={`px-5 py-2 rounded-full text-xs font-medium transition-colors ${
                        active
                          ? "bg-white text-black"
                          : "bg-[#0d0d0d] border border-white/[0.12] text-[#86868b] hover:text-white hover:border-white/40"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-white text-[#1d1d1f]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 max-w-6xl mx-auto">
              {currentGroup.plans.map((plan, index) => (
                <m.div
                  key={`${activeCategory}-${plan.name}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border flex flex-col transition-colors ${
                    plan.highlighted
                      ? "bg-[#0d0d0d] text-white border-black shadow-2xl relative"
                      : "bg-[#f5f5f7] text-[#1d1d1f] border-black/[0.08] hover:border-black/25"
                  }`}
                >
                  {plan.highlighted && (
                    <span className="self-start px-3 py-1 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider mb-4">
                      Most Popular
                    </span>
                  )}
                  <h2 className="text-2xl font-display font-bold mb-2">
                    {plan.name}
                  </h2>
                  <p className={`text-sm mb-5 ${plan.highlighted ? "text-[#86868b]" : "text-[#6e6e73]"}`}>
                    {plan.tagline}
                  </p>
                  <div className={`inline-flex items-center gap-1.5 text-xs font-medium mb-6 ${plan.highlighted ? "text-white/90" : "text-[#1d1d1f]"}`}>
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{plan.timeline}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-white" : "text-[#1d1d1f]"}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <m.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link to={`/enquiry?service=${encodeURIComponent(plan.serviceQuery)}`}>
                      <Button
                        className={`w-full font-semibold rounded-full ${
                          plan.highlighted
                            ? "bg-white text-black hover:bg-[#e5e5e7]"
                            : "bg-[#1d1d1f] text-white hover:bg-black"
                        }`}
                      >
                        Request a Quote
                      </Button>
                    </Link>
                  </m.div>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Project Scope & Timeline Estimator */}
        <section className="py-14 md:py-20 bg-black text-white border-t border-white/[0.08]">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-3">
                Quick Estimator
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-white tracking-tight mb-3">
                Estimate Your Timeline.
              </h2>
              <p className="text-[#86868b] text-sm md:text-base">
                Pick your service, scope, and speed to get an instant delivery window and carry it straight to your enquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-4 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-white/[0.1]">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#86868b] mb-3">
                    1. Select Service
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {estimatorServices.map((svc) => (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => setEstService(svc)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          estService === svc
                            ? "bg-white text-black"
                            : "bg-black border border-white/[0.12] text-[#86868b] hover:text-white"
                        }`}
                      >
                        {svc}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#86868b] mb-3">
                    2. Project Scope
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {estimatorScopes.map((scope) => (
                      <button
                        key={scope.id}
                        type="button"
                        onClick={() => setEstScope(scope.id)}
                        className={`p-3 rounded-2xl text-left border transition-colors ${
                          estScope === scope.id
                            ? "bg-white text-black border-white"
                            : "bg-black text-white border-white/[0.12] hover:border-white/35"
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-display font-semibold">
                          {scope.label}
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 leading-snug ${
                            estScope === scope.id ? "text-black/70" : "text-[#86868b]"
                          }`}
                        >
                          {scope.note}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#86868b] mb-3">
                    3. Delivery Pace
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(["Normal", "Priority"] as const).map((pace) => (
                      <button
                        key={pace}
                        type="button"
                        onClick={() => setEstUrgency(pace)}
                        className={`py-2.5 px-4 rounded-xl text-xs font-medium border transition-colors ${
                          estUrgency === pace
                            ? "bg-white text-black border-white"
                            : "bg-black text-[#86868b] border-white/[0.12] hover:text-white"
                        }`}
                      >
                        {pace === "Priority" ? "Priority Fast-Track" : "Standard Pace"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white text-[#1d1d1f] flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6e6e73] mb-2">
                    Estimated Summary
                  </p>
                  <h3 className="text-xl font-display font-bold text-[#1d1d1f] mb-1">
                    {estService}
                  </h3>
                  <p className="text-xs text-[#6e6e73] mb-5">
                    {selectedScopeObj.label} Scope • {estUrgency === "Priority" ? "Priority Fast-Track" : "Standard Pace"}
                  </p>

                  <div className="p-4 rounded-xl bg-[#f5f5f7] border border-black/[0.06] mb-5">
                    <div className="text-[11px] uppercase tracking-wider text-[#6e6e73] mb-1">
                      Estimated Window
                    </div>
                    <div className="text-lg font-display font-bold text-[#1d1d1f]">
                      {estUrgency === "Priority" ? `Fast-Track (${baseTimeline})` : baseTimeline}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {selectedScopeObj.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-[#1d1d1f]">
                        <Check className="w-4 h-4 flex-shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/enquiry?service=${encodeURIComponent(estService)}&subject=${encodeURIComponent(estimatorSubject)}`}
                >
                  <Button className="w-full rounded-full bg-[#1d1d1f] text-white hover:bg-black font-semibold h-11 text-xs sm:text-sm">
                    Proceed With This Scope
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </MotionProvider>
    </Layout>
  );
};

export default Pricing;
