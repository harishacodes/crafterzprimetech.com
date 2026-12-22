import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/sections/CTASection";
import { m } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What services does Crafterz Prime Tech provide?",
    a: "We deliver Website & Development, Mobile App Development, UI/UX & Creative Design, AI & Machine Learning, Backend & Database Development, Cybersecurity, Digital Marketing, Video Editing & Creative Media, and IT & Digital Support.",
  },
  {
    q: "How long does it typically take to build a project?",
    a: "Landing pages and marketing websites usually take 1–2 weeks. Full-stack web or mobile applications typically range from 4–12 weeks depending on scope.",
  },
  {
    q: "How do I start a project or request a quote?",
    a: "You can fill out the Project Enquiry form or reach out on our Contact page. We respond within 24 hours to schedule a discovery call.",
  },
  {
    q: "Do you provide post-launch support and maintenance?",
    a: "Yes! Every project includes post-launch support, and we offer flexible ongoing retainers for feature updates, monitoring, and scaling.",
  },
  {
    q: "Can you work with our existing design or codebase?",
    a: "Absolutely. We frequently audit, modernize, and extend existing React, Node.js, Python, MongoDB, and MySQL applications.",
  },
  {
    q: "How fast is your turnaround for Reels, Shorts & Video Editing?",
    a: "Short-form Reels and Shorts edits are typically delivered within 48–72 hours. Promotional videos and motion-graphics packages follow agreed weekly sprint schedules.",
  },
  {
    q: "How soon can we see results from SEO and Digital Marketing?",
    a: "Paid Google Ads and social media campaigns start generating traffic immediately upon launch, while organic SEO and content strategies compound over 6–12 weeks with transparent monthly reporting.",
  },
  {
    q: "Do I get full source code ownership and NDA protection?",
    a: "Yes. Upon project completion, you receive 100% ownership of your custom source code, design files, and assets. We also sign NDAs upon request.",
  },
  {
    q: "How do payment milestones work?",
    a: "Projects follow simple milestone-based billing (typically an initial kickoff deposit followed by stage-wise sign-offs), while Digital Marketing, Video Editing, and IT Support are available as flexible monthly retainers.",
  },
];

const FAQ = () => {
  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Frequently Asked Questions"
          description="Answers to common questions about Crafterz Prime Tech's web, mobile, cloud, AI services, project timelines, and ongoing support."
          path="/faq"
          keywords="Crafterz Prime Tech FAQ, software project timeline, web development support"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }}
        />
        <section className="relative pt-16 pb-14 md:min-h-[calc(100vh-4rem)] md:flex md:items-center md:py-16 bg-black text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <m.p
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-4"
              >
                Support
              </m.p>
              <m.h1
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-3xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-5 sm:mb-6"
              >
                Frequently Asked Questions.
              </m.h1>
              <m.p
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-[#86868b] text-base sm:text-lg md:text-xl leading-relaxed"
              >
                Answers to common questions about our process, timelines, and services.
              </m.p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-white text-[#1d1d1f]">
          <div className="container mx-auto px-4 max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((item, idx) => (
                <m.div
                  key={item.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: idx * 0.06 }}
                >
                  <AccordionItem
                    value={`faq-${idx}`}
                    className="px-4 sm:px-6 rounded-2xl bg-[#f5f5f7] border border-black/[0.08] hover:border-black/25 transition-colors"
                  >
                    <AccordionTrigger className="text-left font-display font-semibold text-[#1d1d1f] hover:text-black hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-[#6e6e73] leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                </m.div>
              ))}
            </Accordion>
          </div>
        </section>

        <CTASection />
      </MotionProvider>
    </Layout>
  );
};

export default FAQ;
