import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { RouteErrorBoundary } from "@/components/RouteErrorBoundary";
import Index from "./pages/Index";

const loadSonner = () =>
  import("@/components/ui/sonner").then((m) => ({ default: m.Toaster }));
const loadAbout = () => import("./pages/About");
const loadServices = () => import("./pages/Services");
const loadTeam = () => import("./pages/Team");
const loadReviews = () => import("./pages/Reviews");
const loadContact = () => import("./pages/Contact");
const loadEnquiry = () => import("./pages/Enquiry");
const loadPricing = () => import("./pages/Pricing");
const loadFAQ = () => import("./pages/FAQ");
const loadLegal = () => import("./pages/Legal");
const loadNotFound = () => import("./pages/NotFound");

const Sonner = lazy(loadSonner);
const About = lazy(loadAbout);
const Services = lazy(loadServices);
const Team = lazy(loadTeam);
const Reviews = lazy(loadReviews);
const Contact = lazy(loadContact);
const Enquiry = lazy(loadEnquiry);
const Pricing = lazy(loadPricing);
const FAQ = lazy(loadFAQ);
const Legal = lazy(loadLegal);
const NotFound = lazy(loadNotFound);

function RoutePrefetcher() {
  useEffect(() => {
    let prefetched = false;
    const warmRoutes = () => {
      if (prefetched) return;
      if (typeof navigator !== "undefined" && !navigator.onLine) return;
      prefetched = true;
      const loaders = [loadEnquiry, loadServices, loadContact];
      loaders.forEach((load) => {
        void load().catch(() => {});
      });
    };

    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "touchstart",
      "keydown",
      "online",
    ];
    events.forEach((ev) =>
      window.addEventListener(ev, warmRoutes, { once: true, passive: true })
    );

    const timer = window.setTimeout(warmRoutes, 10000);
    return () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, warmRoutes));
    };
  }, []);

  return null;
}

function PageLoader() {
  return (
    <div
      className="min-h-screen bg-background flex items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <div className="w-8 h-8 rounded-full border-2 border-white/15 border-t-accent animate-spin" />
    </div>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

const App = () => (
  <>
    <Suspense fallback={null}>
      <Sonner />
    </Suspense>
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ScrollManager />
      <RoutePrefetcher />
      <RouteErrorBoundary>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/team" element={<Team />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<Legal type="privacy" />} />
            <Route path="/terms" element={<Legal type="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </BrowserRouter>
  </>
);

export default App;
