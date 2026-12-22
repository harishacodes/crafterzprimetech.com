import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { listPortfolioProjects } from "@/lib/siteContentService";

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const projects = useMemo(() => listPortfolioProjects(), []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-4">
              Our Work
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-6">
              Featured Projects.
            </h1>
            <p className="text-[#86868b] text-lg md:text-xl leading-relaxed">
              Explore our portfolio of successful projects that have helped
              businesses achieve their digital transformation goals.
            </p>
          </motion.div>

          {/* Clean Pill Filter */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 mt-12"
          >
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? "bg-white text-black"
                      : "bg-[#111827] text-[#86868b] hover:text-white border border-white/[0.08]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Apple-Style Product Presentations */}
      <section className="bg-black pb-20">
        <div className="space-y-8 container mx-auto px-4">
          {filteredProjects.map((project, index) => {
            const isLightStage = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55 }}
                className={`rounded-[28px] overflow-hidden p-8 md:p-14 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                  isLightStage
                    ? "bg-[#f5f5f7] text-[#1d1d1f]"
                    : "bg-[#0b1120] text-white border border-white/[0.08]"
                }`}
              >
                {/* Copy Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                      isLightStage ? "text-[#6e6e73]" : "text-[#86868b]"
                    }`}
                  >
                    {project.category}
                  </p>
                  <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight leading-[1.08]">
                    {project.title}
                  </h2>
                  <p
                    className={`text-base md:text-lg leading-relaxed ${
                      isLightStage ? "text-[#6e6e73]" : "text-[#86868b]"
                    }`}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          isLightStage
                            ? "bg-black/[0.06] text-[#1d1d1f]"
                            : "bg-white/[0.07] text-white/85"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-base font-medium hover:underline group ${
                        isLightStage ? "text-[#0066cc]" : "text-[#2997ff]"
                      }`}
                    >
                      Explore Project
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Large Product Visual */}
                <div
                  className={`lg:col-span-7 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-[22px] overflow-hidden shadow-2xl aspect-[16/10] bg-black/20 group"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Portfolio;