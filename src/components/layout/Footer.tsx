import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";
import navbarFooterLogo from "@/assets/crafterz-logo.png";

const footerLinks = {
  company: [
    { name: "About Us", path: "/about" },
    { name: "Team", path: "/team" },
    { name: "Reviews", path: "/reviews" },
  ],
  services: [
    { name: "Website & Development", path: "/services#web" },
    { name: "Mobile App Development", path: "/services#mobile" },
    { name: "UI/UX & Creative Design", path: "/services#design" },
    { name: "AI & Machine Learning", path: "/services#ai" },
    { name: "Digital Marketing", path: "/services#marketing" },
    { name: "Video & IT Support", path: "/services#video" },
  ],
  resources: [
    { name: "Pricing", path: "/pricing" },
    { name: "FAQ", path: "/faq" },
    { name: "Project Enquiry", path: "/enquiry" },
    { name: "Contact", path: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
  ],
};

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/crafterz-prime-tech/home/?viewAsMember=true",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/crafterzprimetech/",
    label: "Instagram",
  },
];

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/[0.08]">
      <div className="container mx-auto px-4 pt-12 pb-28 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center">
              <img
                src={navbarFooterLogo}
                alt="Crafterz Prime Tech"
                width={176}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-9 sm:h-11 md:h-12 max-w-[160px] sm:max-w-none w-auto object-contain object-left text-xs font-semibold text-white whitespace-nowrap overflow-hidden"
              />
            </Link>
            <p className="text-[#86868b] text-xs leading-relaxed max-w-xs">
              Crafterz Prime Tech (CPT) transforms ideas into powerful digital
              solutions. We craft web, mobile, AI, and creative experiences that
              drive business growth.
            </p>
            <div className="space-y-2 pt-2 text-xs">
              <a
                href="mailto:crafterzprimetech@gmail.com"
                className="flex items-center gap-2 py-0.5 text-[#86868b] hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span className="break-all sm:break-normal">crafterzprimetech@gmail.com</span>
              </a>
              <a
                href="tel:+916380240413"
                className="flex items-center gap-2 py-0.5 text-[#86868b] hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-white" />
                <span>+91 6380240413</span>
              </a>
              <div className="flex items-center gap-2 py-0.5 text-[#86868b]">
                <MapPin className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span>Coimbatore, Tamil Nadu - 641 001</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-semibold text-xs text-white mb-4">Company</h2>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-block py-1 text-xs text-[#86868b] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-semibold text-xs text-white mb-4">Services</h2>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-block py-1 text-xs text-[#86868b] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-semibold text-xs text-white mb-4">Resources</h2>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-block py-1 text-xs text-[#86868b] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-semibold text-xs text-white mb-4">Legal</h2>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-block py-1 text-xs text-[#86868b] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[#86868b] text-xs">
            Copyright © {new Date().getFullYear()} Crafterz Prime Tech. All
            rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-white/[0.08] flex items-center justify-center text-white/80 hover:text-black hover:bg-white hover:-translate-y-0.5 transition-all"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
