import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "10+", label: "Projects Delivered" },
  { value: "10+", label: "Happy Clients" },
  { value: "1+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
];

export function HeroSection() {
  return (
    <section className="relative bg-black text-white min-h-[calc(100svh-4rem)] flex items-center py-8 md:py-12 overflow-hidden border-b border-white/[0.08]">
      {/* Subtle White-Silver Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)]"
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Centered Editorial Keynote Header — zero-JS CSS entrance for instant LCP */}
        <div className="max-w-4xl mx-auto text-center animate-hero-up">
          <p className="text-xs md:text-sm font-medium tracking-[0.2em] uppercase text-[#86868b] mb-3">
            Crafterz Prime Tech (CPT)
          </p>

          <h1 className="text-[2.15rem] sm:text-6xl md:text-7xl lg:text-[5rem] font-display font-semibold tracking-[-0.035em] leading-[1.05] sm:leading-[1.03] text-white mb-4">
            We Build Digital
            <br />
            <span className="text-gradient">Experiences</span> That
            <br />
            Transform Business
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#86868b] max-w-2xl mx-auto leading-relaxed mb-6 font-normal">
            Crafterz Prime Tech delivers cutting-edge web and mobile solutions
            that drive growth, enhance user experience, and scale with your
            ambitions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/enquiry">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-[#e5e5e7] rounded-full px-6 sm:px-8 h-11 sm:h-12 text-sm font-semibold shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
              >
                Start Your Project
              </Button>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 py-2 text-white hover:text-[#a1a1a6] text-sm sm:text-base font-medium group transition-colors"
            >
              Explore Services
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Clean Metric Bar */}
        <div className="mt-8 sm:mt-10 md:mt-12 max-w-5xl mx-auto pt-6 sm:pt-8 border-t border-white/[0.1] grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-center animate-hero-up">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="cursor-default transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-white tracking-tight mb-1">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-[#86868b]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
