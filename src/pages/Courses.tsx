import { useEffect, useMemo, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Clock,
  Crown,
  Layers,
  PlayCircle,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listCourses, type Course } from "@/lib/coursesService";
import {
  readIssuedCertificates,
  type IssuedCertificate,
} from "@/lib/certificateGenerator";
import { CertificateModal } from "@/components/CertificateModal";
import { useAuth } from "@/contexts/AuthContext";

type TierFilter = "all" | "free" | "premium";

function CourseCard({ course, index }: { course: Course; index: number }) {
  const isPremium = course.tier === "premium";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`group rounded-3xl bg-card border overflow-hidden flex flex-col transition-all duration-300 ${
        isPremium
          ? "border-lavender/30 hover:border-lavender hover:shadow-2xl hover:shadow-lavender/15"
          : "border-border hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10"
      }`}
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={course.thumbnail_url}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />

        <div className="absolute top-4 left-4 flex items-center gap-2">
          {isPremium ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender text-charcoal text-xs font-bold uppercase tracking-wider shadow-md">
              <Crown className="w-3.5 h-3.5" />
              Premium
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              Free
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md text-foreground text-xs font-medium">
            {course.level}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-background/85 backdrop-blur-md text-xs font-bold">
          {isPremium ? (
            <span className="text-lavender">
              ₹{course.price.toLocaleString("en-IN")}
            </span>
          ) : (
            <span className="text-accent">FREE</span>
          )}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <span
          className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
            isPremium ? "text-lavender" : "text-accent"
          }`}
        >
          {course.category}
        </span>

        <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
          {course.title}
        </h3>

        <p className="text-muted-foreground text-sm mb-5 line-clamp-2 flex-1">
          {course.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground pb-5 mb-5 border-b border-border">
          <span className="flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-lavender" />
            {course.instructor}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-accent" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-lavender" />
            {course.modules.length}{" "}
            {course.modules.length === 1 ? "Module" : "Modules"}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-accent" />
            {course.lessons.length}{" "}
            {course.lessons.length === 1 ? "Lesson" : "Lessons"}
          </span>
        </div>

        <Link to={`/courses/${course.id}`}>
          <Button
            className={`w-full font-semibold ${
              isPremium
                ? "bg-lavender text-charcoal hover:bg-lavender/90"
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            }`}
          >
            <PlayCircle className="w-4 h-4 mr-2" />
            {isPremium ? "Explore Premium Course" : "Start Free Learning"}
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

const Courses = () => {
  const { profile, user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [certificates, setCertificates] = useState<IssuedCertificate[]>([]);
  const [activeCert, setActiveCert] = useState<IssuedCertificate | null>(null);

  useEffect(() => {
    let active = true;
    listCourses(false)
      .then((res) => {
        if (active) setCourses(res.courses);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    setCertificates(readIssuedCertificates());
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(courses.map((c) => c.category)));
    return ["All", ...unique];
  }, [courses]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((course) => {
      if (tierFilter !== "all" && course.tier !== tierFilter) return false;
      if (categoryFilter !== "All" && course.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q)
      );
    });
  }, [courses, tierFilter, categoryFilter, search]);

  const freeCourses = useMemo(
    () => filtered.filter((c) => c.tier === "free"),
    [filtered]
  );
  const premiumCourses = useMemo(
    () => filtered.filter((c) => c.tier === "premium"),
    [filtered]
  );

  return (
    <Layout>
      <section className="pt-28 pb-20 md:pt-36 md:pb-24 bg-black text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-4">
              Crafterz Academy
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-6">
              Learn & Master Modern Tech.
            </h1>
            <p className="text-[#86868b] text-lg md:text-xl leading-relaxed">
              Explore free foundational courses and premium industry bootcamps with verified completion certificates.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Earned Certificates Banner */}
          {certificates.length > 0 && (
            <div className="mb-10 p-6 rounded-3xl bg-card border border-accent/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-foreground text-lg">
                    Your Earned Certificates ({certificates.length})
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Download or print your verified completion certificates anytime.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {certificates.map((cert) => (
                  <Button
                    key={cert.certificateId}
                    size="sm"
                    onClick={() => setActiveCert(cert)}
                    className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                  >
                    <Award className="w-4 h-4 mr-1.5" />
                    {cert.courseTitle}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Search & Filters */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-12 p-5 rounded-2xl bg-card border border-border">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={tierFilter === "all" ? "default" : "outline"}
                onClick={() => setTierFilter("all")}
                className={
                  tierFilter === "all"
                    ? "bg-foreground text-background hover:bg-foreground/90 font-semibold"
                    : ""
                }
              >
                All Courses ({courses.length})
              </Button>
              <Button
                variant={tierFilter === "free" ? "default" : "outline"}
                onClick={() => setTierFilter("free")}
                className={
                  tierFilter === "free"
                    ? "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                    : "border-accent/40 hover:border-accent"
                }
              >
                <Sparkles className="w-4 h-4 mr-1.5" />
                Free Courses ({courses.filter((c) => c.tier === "free").length})
              </Button>
              <Button
                variant={tierFilter === "premium" ? "default" : "outline"}
                onClick={() => setTierFilter("premium")}
                className={
                  tierFilter === "premium"
                    ? "bg-lavender text-charcoal hover:bg-lavender/90 font-semibold"
                    : "border-lavender/40 hover:border-lavender"
                }
              >
                <Crown className="w-4 h-4 mr-1.5" />
                Premium Courses (
                {courses.filter((c) => c.tier === "premium").length})
              </Button>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="pl-10 bg-background"
              />
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  categoryFilter === cat
                    ? "bg-lavender/20 text-lavender border-lavender"
                    : "bg-card text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-96 rounded-3xl bg-card border border-border animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 rounded-3xl bg-card border border-border">
              <p className="text-xl font-display font-semibold text-foreground mb-2">
                No courses match your filter
              </p>
              <p className="text-muted-foreground mb-6">
                Try clearing your search or switching between Free and Premium tabs.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setTierFilter("all");
                  setCategoryFilter("All");
                  setSearch("");
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-20">
              {/* Free Courses Section */}
              {(tierFilter === "all" || tierFilter === "free") &&
                freeCourses.length > 0 && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-accent text-xs font-bold uppercase tracking-widest mb-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          Open Access
                        </span>
                        <h2 className="text-3xl font-display font-bold text-foreground">
                          Free Courses
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-semibold border border-accent/30">
                        {freeCourses.length} Available
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {freeCourses.map((course, idx) => (
                        <CourseCard key={course.id} course={course} index={idx} />
                      ))}
                    </div>
                  </div>
                )}

              {/* Premium Courses Section */}
              {(tierFilter === "all" || tierFilter === "premium") &&
                premiumCourses.length > 0 && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-lavender text-xs font-bold uppercase tracking-widest mb-1">
                          <Crown className="w-3.5 h-3.5" />
                          Pro Tracks & Bootcamps
                        </span>
                        <h2 className="text-3xl font-display font-bold text-foreground">
                          Premium Courses
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-lavender/15 text-lavender text-xs font-semibold border border-lavender/30">
                        {premiumCourses.length} Available
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {premiumCourses.map((course, idx) => (
                        <CourseCard key={course.id} course={course} index={idx} />
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      </section>

      {activeCert && (
        <CertificateModal
          open={Boolean(activeCert)}
          onOpenChange={(open) => !open && setActiveCert(null)}
          defaultStudentName={
            activeCert.studentName ||
            profile?.full_name ||
            user?.email?.split("@")[0] ||
            "Student"
          }
          courseId={activeCert.courseId}
          courseTitle={activeCert.courseTitle}
          courseTier={activeCert.courseTier}
          instructor={activeCert.instructor}
        />
      )}
    </Layout>
  );
};

export default Courses;
