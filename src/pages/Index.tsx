import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { HeroSection } from "@/components/sections/HeroSection";
import { RouteErrorBoundary } from "@/components/RouteErrorBoundary";

const HomeBelowFold = lazy(
  () => import("@/components/sections/HomeBelowFold")
);

const Index = () => {
  const [showBelowFold, setShowBelowFold] = useState(false);
  const belowFoldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showBelowFold) return;

    const reveal = () => setShowBelowFold(true);

    let observer: IntersectionObserver | null = null;
    if (belowFoldRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            reveal();
          }
        },
        { rootMargin: "400px 0px" }
      );
      observer.observe(belowFoldRef.current);
    }

    const events: Array<keyof WindowEventMap> = [
      "scroll",
      "pointerdown",
      "touchstart",
      "keydown",
    ];
    events.forEach((ev) =>
      window.addEventListener(ev, reveal, { once: true, passive: true })
    );

    const timer = window.setTimeout(reveal, 6500);
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, reveal));
    };
  }, [showBelowFold]);

  return (
    <Layout>
      <SEO
        title="Crafterz Prime Tech (CPT) | Digital Product & Engineering Studio"
        description="Crafterz Prime Tech (CPT) delivers cutting-edge web development, mobile apps, UI/UX design, AI & ML, cybersecurity, digital marketing, and IT solutions."
        path="/"
        keywords="Crafterz Prime Tech, CPT, CPT Tech, web development, mobile app development, UI UX design, AI engineering, Coimbatore tech agency"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Crafterz Prime Tech",
          alternateName: ["CPT", "CPT Tech", "Crafterz"],
          url: "https://crafterzprimetech-com.vercel.app/",
          description:
            "Crafterz Prime Tech (CPT) — Digital Product & Engineering Studio crafting scalable web, mobile, AI, and digital growth solutions.",
        }}
      />
      <HeroSection />
      <div ref={belowFoldRef}>
        {showBelowFold ? (
          <RouteErrorBoundary>
            <Suspense fallback={<div className="min-h-[900px] bg-white" />}>
              <HomeBelowFold />
            </Suspense>
          </RouteErrorBoundary>
        ) : (
          <div className="min-h-[900px] bg-white" aria-hidden="true" />
        )}
      </div>
    </Layout>
  );
};

export default Index;
