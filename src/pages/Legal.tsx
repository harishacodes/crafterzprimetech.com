import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { m } from "framer-motion";

interface LegalPageProps {
  type: "privacy" | "terms";
}

const content = {
  privacy: {
    badge: "Legal",
    title: "Privacy Policy",
    subtitle: "How Crafterz Prime Tech collects, uses, and protects your information.",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you submit our contact or project enquiry forms, we collect your name, email address, phone number (optional), company name (optional), and message details solely to respond to your request.",
      },
      {
        heading: "2. How We Use Information",
        body: "We use the details you provide to communicate with you about your inquiry, prepare project proposals, and improve our services. We never sell or rent your personal data to third parties.",
      },
      {
        heading: "3. Data Security & Contact",
        body: "We take reasonable technical safeguards to protect submitted information. For privacy questions or data deletion requests, email us at crafterzprimetech@gmail.com.",
      },
    ],
  },
  terms: {
    badge: "Legal",
    title: "Terms of Service",
    subtitle: "Terms governing the use of Crafterz Prime Tech's website and services.",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "By accessing this website, you agree to comply with these terms and all applicable laws. Project deliverables, milestones, and warranties are governed by individual client agreements.",
      },
      {
        heading: "2. Intellectual Property",
        body: "All branding, graphics, code samples, and content published on this portfolio belong to Crafterz Prime Tech unless otherwise stated.",
      },
      {
        heading: "3. Contact",
        body: "Questions about these terms can be directed to crafterzprimetech@gmail.com.",
      },
    ],
  },
};

const Legal = ({ type }: LegalPageProps) => {
  const page = content[type];

  return (
    <Layout>
      <MotionProvider>
        <SEO
          title={page.title}
          description={page.subtitle}
          path={type === "privacy" ? "/privacy" : "/terms"}
        />
        <section className="relative py-20 md:min-h-[calc(100vh-4rem)] md:flex md:items-center md:py-16 bg-black text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <m.div
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white font-semibold text-xs uppercase tracking-widest">
                {page.badge}
              </span>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-4 mb-6">
                {page.title}
              </h1>
              <p className="text-[#86868b] text-lg">{page.subtitle}</p>
            </m.div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-white text-[#1d1d1f]">
          <div className="container mx-auto px-4 max-w-3xl space-y-5 sm:space-y-6">
            {page.sections.map((section, idx) => (
              <m.div
                key={section.heading}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-5 sm:p-8 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] hover:border-black/25 transition-colors"
              >
                <h2 className="text-lg sm:text-xl font-display font-bold text-[#1d1d1f] mb-2.5 sm:mb-3">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#6e6e73] leading-relaxed">{section.body}</p>
              </m.div>
            ))}
          </div>
        </section>
      </MotionProvider>
    </Layout>
  );
};

export default Legal;
