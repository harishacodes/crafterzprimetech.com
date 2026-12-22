import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { m } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Page Not Found (404)"
          description="The requested page could not be found on Crafterz Prime Tech."
          path={location.pathname}
          noIndex
        />
        <div className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center bg-black text-white px-4 py-16 overflow-hidden">
          <m.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-center max-w-lg relative z-10"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs font-semibold uppercase tracking-widest mb-4">
              404 Error
            </span>
            <h1 className="mb-4 text-6xl sm:text-7xl font-display font-bold text-gradient">
              404
            </h1>
            <p className="mb-8 text-base sm:text-lg text-[#86868b]">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <m.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link to="/">
                  <Button className="bg-white text-black hover:bg-[#e5e5e7] rounded-full font-semibold px-7">
                    Return Home
                  </Button>
                </Link>
              </m.div>
              <Link to="/services">
                <Button
                  variant="outline"
                  className="rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white px-6"
                >
                  Services
                </Button>
              </Link>
              <Link to="/pricing">
                <Button
                  variant="outline"
                  className="rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white px-6"
                >
                  Pricing
                </Button>
              </Link>
              <Link to="/enquiry">
                <Button
                  variant="outline"
                  className="rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white px-6"
                >
                  Start a Project
                </Button>
              </Link>
            </div>
          </m.div>
        </div>
      </MotionProvider>
    </Layout>
  );
};

export default NotFound;
