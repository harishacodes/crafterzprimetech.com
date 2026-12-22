import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import navbarFooterLogo from "@/assets/crafterz-logo.png";

const CommandSearch = lazy(() => import("@/components/CommandSearch"));

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  {
    name: "Services",
    path: "/services",
    subLinks: [
      { name: "Website & Development", path: "/services#web" },
      { name: "Mobile App Development", path: "/services#mobile" },
      { name: "UI/UX & Creative Design", path: "/services#design" },
      { name: "AI & Machine Learning", path: "/services#ai" },
      { name: "Backend & Database", path: "/services#backend" },
      { name: "Cybersecurity", path: "/services#security" },
      { name: "Digital Marketing", path: "/services#marketing" },
      { name: "Video Editing & Media", path: "/services#video" },
      { name: "IT & Digital Support", path: "/services#support" },
    ],
  },
  { name: "Team", path: "/team" },
  { name: "Reviews", path: "/reviews" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (path: string) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-black/95 backdrop-blur-xl border-b border-white/[0.1]"
            : "bg-black/85 backdrop-blur-md border-b border-white/[0.06]"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              aria-label="Crafterz Prime Tech Home"
              className="inline-flex items-center flex-shrink-0 min-w-0 group transition-transform duration-200 hover:scale-[1.02]"
            >
              <img
                src={navbarFooterLogo}
                alt="Crafterz Prime Tech"
                width={160}
                height={44}
                decoding="async"
                className="h-8 sm:h-10 md:h-11 max-w-[140px] sm:max-w-[180px] w-auto object-contain object-left text-xs font-semibold text-white whitespace-nowrap overflow-hidden"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-8"
            >
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setHoveredLink(link.name)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <Link
                      to={link.path}
                      className={`relative text-xs font-normal tracking-wide transition-colors flex items-center gap-1 py-2 ${
                        active
                          ? "text-white font-medium"
                          : "text-[#86868b] hover:text-white"
                      }`}
                    >
                      {link.name}
                      {link.subLinks && (
                        <ChevronDown
                          className={`w-3 h-3 transition-transform duration-200 ${
                            hoveredLink === link.name ? "rotate-180" : ""
                          }`}
                        />
                      )}
                      {active && (
                        <span className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-white transition-all duration-200" />
                      )}
                    </Link>

                    {link.subLinks && hoveredLink === link.name && (
                      <div className="absolute top-full left-0 mt-1 w-64 rounded-2xl bg-[#0d0d0d]/95 backdrop-blur-xl border border-white/[0.12] shadow-2xl py-2 overflow-hidden">
                        {link.subLinks.map((subLink) => (
                          <Link
                            key={subLink.name}
                            to={subLink.path}
                            className="block px-4 py-2 text-xs text-[#86868b] hover:text-white hover:bg-white/[0.06] hover:pl-5 transition-all"
                          >
                            {subLink.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Search & Primary Action */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Quick search (Ctrl+K)"
                title="Quick search (Ctrl+K)"
                className="inline-flex items-center gap-2 h-8 px-3 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs text-[#86868b] hover:text-white hover:border-white/25 transition-colors"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-[11px]">Ctrl K</span>
              </button>
              <Link to="/enquiry">
                <Button
                  size="sm"
                  className="bg-white text-black hover:bg-[#e5e5e7] rounded-full h-8 px-4 text-xs font-medium transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                >
                  Start a Project
                </Button>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className="p-2 text-white/85 hover:text-white transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-white/85 hover:text-white transition-colors"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-2xl border-t border-white/[0.08] overflow-hidden">
            <div className="container mx-auto px-6 py-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 border-b border-white/[0.08] text-lg font-display font-medium transition-colors ${
                    isActive(link.path)
                      ? "text-white"
                      : "text-[#86868b] hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-6">
                <Link
                  to="/enquiry"
                  className="block"
                  onClick={() => setIsOpen(false)}
                >
                  <Button className="w-full bg-white text-black hover:bg-[#e5e5e7] rounded-full font-medium">
                    Start a Project
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
