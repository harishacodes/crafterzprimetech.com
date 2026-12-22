import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, ChevronRight, Heart, Zap, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const perks = [
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive health insurance and wellness programs." },
  { icon: Zap, title: "Learning Budget", description: "$2,000 annual learning and development budget." },
  { icon: Users, title: "Team Events", description: "Regular team outings, hackathons, and celebrations." },
  { icon: Globe, title: "Remote Friendly", description: "Flexible remote work options and home office setup." },
];

const jobs = [
  {
    id: 1,
    title: "Senior React Developer",
    department: "Engineering",
    location: "Remote / San Francisco",
    type: "Full-time",
    description: "Join our frontend team to build cutting-edge web applications using React and TypeScript.",
  },
  {
    id: 2,
    title: "Backend Engineer (Node.js)",
    department: "Engineering",
    location: "Remote / New York",
    type: "Full-time",
    description: "Design and implement scalable backend services and APIs for our growing platform.",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote / Los Angeles",
    type: "Full-time",
    description: "Create beautiful, intuitive interfaces that delight our users and clients.",
  },
  {
    id: 4,
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Remote",
    type: "Full-time",
    description: "Build and maintain our cloud infrastructure and CI/CD pipelines.",
  },
  {
    id: 5,
    title: "Product Manager",
    department: "Product",
    location: "San Francisco",
    type: "Full-time",
    description: "Lead product strategy and work closely with engineering and design teams.",
  },
  {
    id: 6,
    title: "Mobile Developer (React Native)",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Build cross-platform mobile applications for our enterprise clients.",
  },
];

const Careers = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-24 bg-black text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-4">
              Careers
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-6">
              Join Our Growing Team.
            </h1>
            <p className="text-[#86868b] text-lg md:text-xl leading-relaxed">
              Be part of a team that's shaping the future of technology. We're looking 
              for talented individuals who share our passion for innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Why Join Us</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3 mb-4">
              Perks & Benefits
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((perk, index) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <perk.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {perk.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {perk.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Open Positions</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3 mb-4">
              Current Openings
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our open positions and find your next career opportunity.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Job Application: ${job.title}`)}`}
                  className="block group p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lavender text-sm font-medium">{job.department}</span>
                      </div>
                      <h3 className="text-xl font-display font-semibold text-foreground group-hover:text-accent transition-colors mb-2">
                        {job.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 md:mb-0">
                        {job.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-accent" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-lavender" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Don't See a Perfect Fit?
            </h2>
            <p className="text-primary-foreground/70 mb-8">
              We're always interested in hearing from talented people. Send us your resume 
              and we'll keep you in mind for future opportunities.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Get in Touch
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Careers;
