import { m } from "framer-motion";

const stackGroups = [
  {
    category: "Web & Mobile",
    tools: ["React", "Next.js", "TypeScript", "React Native", "Flutter", "PWA"],
  },
  {
    category: "Backend & Data",
    tools: ["Node.js", "Python", "REST APIs", "MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    category: "AI & Security",
    tools: ["Generative AI", "LLMs & Chatbots", "Machine Learning", "Security Audits", "OAuth / JWT", "Automation"],
  },
  {
    category: "Design, Media & Growth",
    tools: ["Figma", "UI/UX Systems", "Premiere Pro", "Motion Graphics", "Technical SEO", "Google Ads"],
  },
];

export function TechStackSection() {
  return (
    <section className="py-20 md:py-24 bg-[#f5f5f7] text-[#1d1d1f] border-b border-black/[0.08]">
      <div className="container mx-auto px-4">
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto text-center mb-12 md:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6e6e73] mb-3">
            Tools & Technologies
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight text-[#1d1d1f] mb-4">
            Built With Modern Standards.
          </h2>
          <p className="text-[#6e6e73] text-base md:text-lg">
            Production-tested stacks across engineering, AI, creative media, and digital growth.
          </p>
        </m.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stackGroups.map((group, idx) => (
            <m.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_6px_24px_rgba(0,0,0,0.03)]"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73] mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-xs font-medium text-[#1d1d1f]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
