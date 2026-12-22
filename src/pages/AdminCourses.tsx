import { useCallback, useEffect, useMemo, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";
import NotFound from "@/pages/NotFound";
import {
  createCourse,
  deleteCourse,
  listCourses,
  updateCourse,
  type Course,
  type CourseInput,
  type CourseLesson,
  type CourseLevel,
  type CourseModule,
  type CourseTier,
} from "@/lib/coursesService";
import {
  AdminBlogSection,
  AdminEnquiriesAndCertsSection,
  AdminPortfolioSection,
  AdminServicesSection,
  AdminTeamSection,
} from "@/components/admin/AdminSiteSections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Briefcase,
  Crown,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  HardDrive,
  Layers,
  Mail,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";

type AdminTab =
  | "courses"
  | "portfolio"
  | "services"
  | "team"
  | "blog"
  | "enquiries";

const CATEGORIES = [
  "Web Development",
  "Mobile Development",
  "AI & Machine Learning",
  "Cloud Solutions",
  "UI/UX Design",
  "Backend Development",
  "Cybersecurity",
];

const LEVELS: CourseLevel[] = ["Beginner", "Intermediate", "Advanced"];

const createEmptyLesson = (index: number): CourseLesson => ({
  id: `lesson-${Date.now()}-${index}`,
  title: "",
  duration: "15:00",
  videoUrl: "",
  content: "",
  isPreview: index === 0,
});

const createEmptyModule = (index: number): CourseModule => ({
  id: `mod-${Date.now()}-${index}`,
  title: `Module ${index + 1}`,
  description: "",
  lessons: [createEmptyLesson(0)],
});

const emptyCourseForm = (): CourseInput => ({
  title: "",
  description: "",
  category: "Web Development",
  tier: "free",
  price: 0,
  level: "Beginner",
  duration: "4 Hours",
  instructor: "Crafterz Prime Tech",
  thumbnail_url: "",
  video_url: "",
  modules: [createEmptyModule(0)],
  is_published: true,
});

const AdminCourses = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>("courses");
  const [courses, setCourses] = useState<Course[]>([]);
  const [storageMode, setStorageMode] = useState<"supabase" | "local">("local");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [tierFilter, setTierFilter] = useState<"all" | CourseTier>("all");
  const [search, setSearch] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [form, setForm] = useState<CourseInput>(emptyCourseForm);
  const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await listCourses(true);
      setCourses(res.courses);
      setStorageMode(res.storageMode);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load courses."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) {
      loadCourses();
    }
  }, [isAdmin, loadCourses]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      if (tierFilter !== "all" && c.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q)
      );
    });
  }, [courses, tierFilter, search]);

  if (authLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24">
          <div className="h-64 rounded-3xl bg-card border border-border animate-pulse" />
        </div>
      </Layout>
    );
  }

  if (!isAdmin) {
    return <NotFound />;
  }

  const openCreateModal = () => {
    setEditingCourseId(null);
    setForm(emptyCourseForm());
    setDialogOpen(true);
  };

  const openEditModal = (course: Course) => {
    setEditingCourseId(course.id);
    setForm({
      title: course.title,
      description: course.description,
      category: course.category,
      tier: course.tier,
      price: course.price,
      level: course.level,
      duration: course.duration,
      instructor: course.instructor,
      thumbnail_url: course.thumbnail_url,
      video_url: course.video_url,
      modules:
        course.modules.length > 0
          ? course.modules
          : [createEmptyModule(0)],
      is_published: course.is_published,
    });
    setDialogOpen(true);
  };

  const addModule = () => {
    setForm((prev) => ({
      ...prev,
      modules: [...prev.modules, createEmptyModule(prev.modules.length)],
    }));
  };

  const updateModuleField = (
    modIdx: number,
    patch: Partial<CourseModule>
  ) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.map((m, i) =>
        i === modIdx ? { ...m, ...patch } : m
      ),
    }));
  };

  const removeModule = (modIdx: number) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.filter((_, i) => i !== modIdx),
    }));
  };

  const addLessonToModule = (modIdx: number) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.map((m, i) =>
        i === modIdx
          ? {
              ...m,
              lessons: [...m.lessons, createEmptyLesson(m.lessons.length)],
            }
          : m
      ),
    }));
  };

  const updateLessonInModule = (
    modIdx: number,
    lessonIdx: number,
    patch: Partial<CourseLesson>
  ) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.map((m, i) =>
        i === modIdx
          ? {
              ...m,
              lessons: m.lessons.map((l, j) =>
                j === lessonIdx ? { ...l, ...patch } : l
              ),
            }
          : m
      ),
    }));
  };

  const removeLessonFromModule = (modIdx: number, lessonIdx: number) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.map((m, i) =>
        i === modIdx
          ? {
              ...m,
              lessons: m.lessons.filter((_, j) => j !== lessonIdx),
            }
          : m
      ),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Course title and description are required.");
      return;
    }

    const cleanedModules: CourseModule[] = form.modules
      .filter((m) => m.title.trim())
      .map((m, modIdx) => ({
        ...m,
        id: m.id || `mod-${Date.now()}-${modIdx}`,
        title: m.title.trim(),
        description: (m.description || "").trim(),
        lessons: m.lessons
          .filter((l) => l.title.trim())
          .map((l, lIdx) => ({
            ...l,
            id: l.id || `lesson-${Date.now()}-${modIdx}-${lIdx}`,
            title: l.title.trim(),
          })),
      }));

    const payload: CourseInput = {
      ...form,
      price: form.tier === "premium" ? Number(form.price) || 0 : 0,
      modules: cleanedModules,
    };

    setSaving(true);
    try {
      if (editingCourseId) {
        const res = await updateCourse(editingCourseId, payload);
        setStorageMode(res.storageMode);
        toast.success("Course & modules updated!");
      } else {
        const res = await createCourse(payload, user?.id);
        setStorageMode(res.storageMode);
        toast.success("New course created!");
      }
      setDialogOpen(false);
      await loadCourses();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save course."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (course: Course) => {
    try {
      await updateCourse(course.id, {
        ...course,
        is_published: !course.is_published,
      });
      toast.success(
        course.is_published ? "Course moved to drafts." : "Course published!"
      );
      await loadCourses();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update visibility."
      );
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCourse(deleteTarget.id);
      toast.success(`Deleted "${deleteTarget.title}"`);
      setDeleteTarget(null);
      await loadCourses();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete course."
      );
    }
  };

  const freeCount = courses.filter((c) => c.tier === "free").length;
  const premiumCount = courses.filter((c) => c.tier === "premium").length;
  const publishedCount = courses.filter((c) => c.is_published).length;

  const tabs: Array<{ id: AdminTab; label: string; icon: typeof BookOpen }> = [
    { id: "courses", label: "Courses & Modules", icon: BookOpen },
    { id: "portfolio", label: "Portfolio", icon: Briefcase },
    { id: "services", label: "Services", icon: Layers },
    { id: "team", label: "Team", icon: Users },
    { id: "blog", label: "Blog", icon: FileText },
    { id: "enquiries", label: "Enquiries & Certs", icon: Mail },
  ];

  return (
    <Layout>
      <section className="py-12 md:py-16 bg-black border-b border-white/[0.08]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin Workspace
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0b1120] border border-white/[0.08] text-xs text-[#86868b]">
                  {storageMode === "supabase" ? (
                    <>
                      <Database className="w-3.5 h-3.5 text-accent" />
                      Supabase DB Connected
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-3.5 h-3.5 text-accent" />
                      Local Storage Mode
                    </>
                  )}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-semibold text-white tracking-tight">
                Admin Control Center
              </h1>
              <p className="text-[#86868b] mt-2 text-sm md:text-base">
                Manage Courses, Modules, Portfolio, Services, Team, Blog, Enquiries & Certificates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/courses">
                <Button
                  variant="outline"
                  className="rounded-full border-white/15 hover:border-white/40 h-11 px-5"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Courses Page
                </Button>
              </Link>
              {activeTab === "courses" && (
                <Button
                  size="lg"
                  onClick={openCreateModal}
                  className="bg-accent text-white hover:bg-accent/90 rounded-full font-medium h-11 px-6"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Course
                </Button>
              )}
            </div>
          </div>

          {/* Admin Section Tabs */}
          <div className="flex flex-wrap gap-2 mt-8">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                size="sm"
                variant={activeTab === tab.id ? "default" : "outline"}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 ${
                  activeTab === tab.id
                    ? "bg-white text-black hover:bg-white/90 font-semibold"
                    : "border-white/10 bg-[#0b1120] text-[#86868b] hover:text-white"
                }`}
              >
                <tab.icon className="w-4 h-4 mr-1.5" />
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-black">
        <div className="container mx-auto px-4 space-y-8">
          {activeTab === "courses" && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-6 rounded-2xl bg-[#0b1120] border border-white/[0.08]">
                  <p className="text-xs uppercase tracking-wider text-[#86868b]">
                    Total Courses
                  </p>
                  <p className="text-3xl font-display font-semibold text-white mt-2">
                    {courses.length}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-[#0b1120] border border-white/[0.08]">
                  <p className="text-xs uppercase tracking-wider text-accent">
                    Free Courses
                  </p>
                  <p className="text-3xl font-display font-semibold text-white mt-2">
                    {freeCount}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-[#0b1120] border border-white/[0.08]">
                  <p className="text-xs uppercase tracking-wider text-amber-400">
                    Premium Courses
                  </p>
                  <p className="text-3xl font-display font-semibold text-white mt-2">
                    {premiumCount}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-[#0b1120] border border-white/[0.08]">
                  <p className="text-xs uppercase tracking-wider text-emerald-400">
                    Published Live
                  </p>
                  <p className="text-3xl font-display font-semibold text-white mt-2">
                    {publishedCount}
                  </p>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between p-4 rounded-2xl bg-[#0b1120] border border-white/[0.08]">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={tierFilter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTierFilter("all")}
                    className={`rounded-full ${
                      tierFilter === "all"
                        ? "bg-white text-black hover:bg-white/90 font-semibold"
                        : "border-white/10 text-[#86868b]"
                    }`}
                  >
                    All ({courses.length})
                  </Button>
                  <Button
                    variant={tierFilter === "free" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTierFilter("free")}
                    className={`rounded-full ${
                      tierFilter === "free"
                        ? "bg-accent text-white hover:bg-accent/90 font-semibold"
                        : "border-white/10 text-[#86868b]"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    Free ({freeCount})
                  </Button>
                  <Button
                    variant={tierFilter === "premium" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTierFilter("premium")}
                    className={`rounded-full ${
                      tierFilter === "premium"
                        ? "bg-amber-500 text-black hover:bg-amber-400 font-semibold"
                        : "border-white/10 text-[#86868b]"
                    }`}
                  >
                    <Crown className="w-3.5 h-3.5 mr-1" />
                    Premium ({premiumCount})
                  </Button>
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-[#86868b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter courses..."
                    className="pl-10 bg-black/70 border-white/[0.1] text-white rounded-full"
                  />
                </div>
              </div>

              {/* Course List */}
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-24 rounded-2xl bg-[#0b1120] border border-white/[0.08] animate-pulse"
                    />
                  ))}
                </div>
              ) : filteredCourses.length === 0 ? (
                <div className="text-center py-16 rounded-3xl bg-[#0b1120] border border-white/[0.08]">
                  <BookOpen className="w-12 h-12 text-[#86868b] mx-auto mb-3" />
                  <p className="text-lg font-display font-semibold text-white">
                    No courses found
                  </p>
                  <p className="text-sm text-[#86868b] mt-1 mb-6">
                    Click "Create New Course" to add a Free or Premium course with modules.
                  </p>
                  <Button
                    onClick={openCreateModal}
                    className="bg-accent text-white hover:bg-accent/90 rounded-full font-medium"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Course
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredCourses.map((course) => {
                    const isPremium = course.tier === "premium";
                    return (
                      <div
                        key={course.id}
                        className="p-5 rounded-2xl bg-[#0b1120] border border-white/[0.08] hover:border-white/20 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="flex items-start sm:items-center gap-4">
                          <img
                            src={course.thumbnail_url}
                            alt={course.title}
                            className="w-24 h-16 rounded-xl object-cover flex-shrink-0 border border-white/10"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              {isPremium ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-semibold uppercase">
                                  <Crown className="w-3 h-3" />
                                  Premium · ₹
                                  {course.price.toLocaleString("en-IN")}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent/20 border border-accent/40 text-accent text-[11px] font-semibold uppercase">
                                  <Sparkles className="w-3 h-3" />
                                  Free
                                </span>
                              )}
                              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#86868b]">
                                {course.category}
                              </span>
                              <span
                                className={`text-[11px] px-2.5 py-0.5 rounded-full ${
                                  course.is_published
                                    ? "bg-emerald-500/15 text-emerald-400"
                                    : "bg-white/[0.06] text-[#86868b]"
                                }`}
                              >
                                {course.is_published ? "Published" : "Draft"}
                              </span>
                            </div>
                            <h3 className="text-lg font-display font-semibold text-white">
                              {course.title}
                            </h3>
                            <p className="text-xs text-[#86868b] mt-0.5">
                              {course.instructor} · {course.level} ·{" "}
                              {course.duration} · {course.modules.length}{" "}
                              modules · {course.lessons.length} lessons
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <Link to={`/courses/${course.id}`}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-full border-white/15"
                            >
                              <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                              View
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleTogglePublished(course)}
                            className="rounded-full border-white/15"
                          >
                            {course.is_published ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5 mr-1.5" />
                                Unpublish
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5 mr-1.5" />
                                Publish
                              </>
                            )}
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => openEditModal(course)}
                            className="bg-accent text-white hover:bg-accent/90 rounded-full font-medium"
                          >
                            <Edit3 className="w-3.5 h-3.5 mr-1.5" />
                            Edit & Modules
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeleteTarget(course)}
                            className="rounded-full"
                          >
                            <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === "portfolio" && <AdminPortfolioSection />}
          {activeTab === "services" && <AdminServicesSection />}
          {activeTab === "team" && <AdminTeamSection />}
          {activeTab === "blog" && <AdminBlogSection />}
          {activeTab === "enquiries" && <AdminEnquiriesAndCertsSection />}
        </div>
      </section>

      {/* Create / Edit Course & Modules Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="w-[95vw] sm:w-full max-w-3xl max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-[#0b1120] border-white/[0.12] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display font-bold">
              {editingCourseId
                ? "Edit Course & Modules"
                : "Create New Course"}
            </DialogTitle>
            <DialogDescription>
              Set Free or Premium tier, add Modules, and configure Lessons inside each module.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-5 mt-2">
            {/* Tier Switcher */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Course Plan Type *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, tier: "free", price: 0 }))
                  }
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    form.tier === "free"
                      ? "bg-accent/15 border-accent text-foreground"
                      : "bg-background border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-2 font-display font-bold text-accent">
                    <Sparkles className="w-4 h-4" />
                    Free Course
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Open to all students with full lesson access.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      tier: "premium",
                      price: prev.price > 0 ? prev.price : 1499,
                    }))
                  }
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    form.tier === "premium"
                      ? "bg-lavender/15 border-lavender text-foreground"
                      : "bg-background border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-2 font-display font-bold text-lavender">
                    <Crown className="w-4 h-4" />
                    Premium Course
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Paid track with free preview & locked full lessons.
                  </p>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Course Title *
                </label>
                <Input
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g., Full-Stack React Mastery"
                  required
                  className="bg-background"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Category
                </label>
                <Select
                  value={form.category}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                Description *
              </label>
              <Textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="What will students build and learn?"
                required
                className="bg-background"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Level
                </label>
                <Select
                  value={form.level}
                  onValueChange={(value: CourseLevel) =>
                    setForm((prev) => ({ ...prev, level: value }))
                  }
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LEVELS.map((lvl) => (
                      <SelectItem key={lvl} value={lvl}>
                        {lvl}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Duration
                </label>
                <Input
                  value={form.duration}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, duration: e.target.value }))
                  }
                  placeholder="e.g., 6h 30m"
                  className="bg-background"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Instructor
                </label>
                <Input
                  value={form.instructor}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, instructor: e.target.value }))
                  }
                  placeholder="Instructor name"
                  className="bg-background"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {form.tier === "premium" && (
                <div>
                  <label className="block text-xs font-medium text-lavender mb-1.5">
                    Premium Price (INR ₹) *
                  </label>
                  <Input
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        price: Number(e.target.value) || 0,
                      }))
                    }
                    className="bg-background border-lavender/40"
                  />
                </div>
              )}

              <div className={form.tier === "free" ? "md:col-span-2" : ""}>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Thumbnail Image URL
                </label>
                <Input
                  value={form.thumbnail_url}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      thumbnail_url: e.target.value,
                    }))
                  }
                  placeholder="https://images.unsplash.com/..."
                  className="bg-background"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                Course Intro Video URL (YouTube or MP4)
              </label>
              <Input
                value={form.video_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, video_url: e.target.value }))
                }
                placeholder="https://www.youtube.com/watch?v=..."
                className="bg-background"
              />
            </div>

            {/* Dynamic Modules & Lessons Builder */}
            <div className="pt-4 border-t border-border space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-foreground">
                    Modules & Lessons ({form.modules.length} Modules)
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Organize the course into structured modules and add lessons inside each module.
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={addModule}
                  className="bg-lavender text-charcoal hover:bg-lavender/90 font-semibold"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Module
                </Button>
              </div>

              <div className="space-y-5">
                {form.modules.map((mod, modIdx) => (
                  <div
                    key={mod.id}
                    className="p-4 rounded-2xl bg-muted/60 border border-lavender/30 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-lavender">
                        Module {modIdx + 1}
                      </span>
                      <div className="flex items-center gap-3">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => addLessonToModule(modIdx)}
                          className="h-7 text-xs border-accent/40 hover:border-accent"
                        >
                          <Plus className="w-3.5 h-3.5 mr-1" />
                          Add Lesson
                        </Button>
                        {form.modules.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeModule(modIdx)}
                            className="text-xs text-destructive hover:underline"
                          >
                            Delete Module
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Input
                        placeholder="Module Title *"
                        value={mod.title}
                        onChange={(e) =>
                          updateModuleField(modIdx, { title: e.target.value })
                        }
                        className="bg-background"
                      />
                      <Input
                        placeholder="Module short description (optional)"
                        value={mod.description || ""}
                        onChange={(e) =>
                          updateModuleField(modIdx, {
                            description: e.target.value,
                          })
                        }
                        className="bg-background"
                      />
                    </div>

                    <div className="space-y-3 pl-2 border-l-2 border-accent/40">
                      {mod.lessons.map((lesson, lIdx) => (
                        <div
                          key={lesson.id}
                          className="p-3.5 rounded-xl bg-background border border-border space-y-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-accent">
                              Lesson {lIdx + 1}
                            </span>
                            <div className="flex items-center gap-4">
                              {form.tier === "premium" && (
                                <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                                  <Switch
                                    checked={Boolean(lesson.isPreview)}
                                    onCheckedChange={(checked) =>
                                      updateLessonInModule(modIdx, lIdx, {
                                        isPreview: checked,
                                      })
                                    }
                                  />
                                  Free Preview
                                </label>
                              )}
                              {mod.lessons.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeLessonFromModule(modIdx, lIdx)
                                  }
                                  className="text-xs text-destructive hover:underline"
                                >
                                  Remove Lesson
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <Input
                              placeholder="Lesson title"
                              value={lesson.title}
                              onChange={(e) =>
                                updateLessonInModule(modIdx, lIdx, {
                                  title: e.target.value,
                                })
                              }
                              className="sm:col-span-2 bg-card"
                            />
                            <Input
                              placeholder="Duration (15:00)"
                              value={lesson.duration}
                              onChange={(e) =>
                                updateLessonInModule(modIdx, lIdx, {
                                  duration: e.target.value,
                                })
                              }
                              className="bg-card"
                            />
                          </div>
                          <Input
                            placeholder="Lesson Video URL (YouTube / MP4)"
                            value={lesson.videoUrl}
                            onChange={(e) =>
                              updateLessonInModule(modIdx, lIdx, {
                                videoUrl: e.target.value,
                              })
                            }
                            className="bg-card"
                          />
                          <Textarea
                            rows={2}
                            placeholder="Lesson summary or study notes"
                            value={lesson.content}
                            onChange={(e) =>
                              updateLessonInModule(modIdx, lIdx, {
                                content: e.target.value,
                              })
                            }
                            className="bg-card"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <label className="flex items-center gap-3 text-sm font-medium cursor-pointer">
                <Switch
                  checked={form.is_published}
                  onCheckedChange={(checked) =>
                    setForm((prev) => ({ ...prev, is_published: checked }))
                  }
                />
                Publish immediately to students
              </label>

              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                >
                  {saving
                    ? "Saving..."
                    : editingCourseId
                    ? "Save Changes"
                    : "Create Course"}
                </Button>
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Course?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deleteTarget?.title}"? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
};

export default AdminCourses;
