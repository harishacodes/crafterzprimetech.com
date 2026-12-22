import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Crown,
  Layers,
  Lock,
  PlayCircle,
  Sparkles,
  User,
} from "lucide-react";
import {
  getCourseById,
  getStudentProgress,
  saveStudentProgress,
  toEmbedVideoUrl,
  type Course,
  type CourseLesson,
  type CourseModule,
  type StudentProgress,
} from "@/lib/coursesService";
import { CertificateModal } from "@/components/CertificateModal";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, profile, isAdmin } = useAuth();

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeLessonId, setActiveLessonId] = useState<string>("");
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [progress, setProgress] = useState<StudentProgress>({
    completedLessons: [],
    hasPremiumAccess: false,
  });

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    Promise.all([getCourseById(id), getStudentProgress(id, user?.id)])
      .then(([foundCourse, loadedProgress]) => {
        if (!active) return;
        setCourse(foundCourse);
        setProgress(loadedProgress);
        if (foundCourse) {
          const firstLesson =
            foundCourse.modules[0]?.lessons[0] || foundCourse.lessons[0];
          if (firstLesson) setActiveLessonId(firstLesson.id);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, user?.id]);

  const modules: CourseModule[] = useMemo(() => {
    if (!course) return [];
    if (course.modules.length > 0) return course.modules;
    const fallbackLessons: CourseLesson[] =
      course.lessons.length > 0
        ? course.lessons
        : [
            {
              id: "intro",
              title: "Course Introduction",
              duration: course.duration,
              videoUrl: course.video_url,
              content: course.description,
              isPreview: true,
            },
          ];
    return [
      {
        id: "mod-default",
        title: "Module 1: Course Curriculum",
        description: "",
        lessons: fallbackLessons,
      },
    ];
  }, [course]);

  const allLessons: CourseLesson[] = useMemo(
    () => modules.flatMap((m) => m.lessons),
    [modules]
  );

  const activeLessonIndex = useMemo(() => {
    const idx = allLessons.findIndex((l) => l.id === activeLessonId);
    return idx >= 0 ? idx : 0;
  }, [allLessons, activeLessonId]);

  const activeLesson = allLessons[activeLessonIndex] || allLessons[0];

  const canAccessLesson = (lesson: CourseLesson | undefined): boolean => {
    if (!course || !lesson) return false;
    if (course.tier === "free") return true;
    if (isAdmin || progress.hasPremiumAccess) return true;
    return Boolean(lesson.isPreview);
  };

  const completedCount = allLessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;
  const completionPct =
    allLessons.length > 0
      ? Math.round((completedCount / allLessons.length) * 100)
      : 0;
  const isCourseCompleted =
    allLessons.length > 0 && completedCount === allLessons.length;

  const toggleLessonComplete = async (lessonId: string) => {
    if (!course) return;
    const exists = progress.completedLessons.includes(lessonId);
    const nextCompleted = exists
      ? progress.completedLessons.filter((item) => item !== lessonId)
      : [...progress.completedLessons, lessonId];
    const nextProgress = { ...progress, completedLessons: nextCompleted };
    setProgress(nextProgress);
    await saveStudentProgress(course.id, nextProgress, user?.id);

    const nowAllCompleted =
      allLessons.length > 0 &&
      allLessons.every((l) => nextCompleted.includes(l.id));

    if (!exists && nowAllCompleted) {
      toast.success(
        "Congratulations! Course completed — your certificate is ready!"
      );
      setCertModalOpen(true);
    } else {
      toast.success(
        exists ? "Lesson marked incomplete." : "Lesson completed! Keep going."
      );
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24">
          <div className="h-96 rounded-3xl bg-card border border-border animate-pulse" />
        </div>
      </Layout>
    );
  }

  if (!course) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl font-display font-bold mb-4">
            Course Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            This course may have been removed or unpublished.
          </p>
          <Link to="/courses">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Browse All Courses
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const isPremium = course.tier === "premium";
  const lessonUnlocked = canAccessLesson(activeLesson);
  const video = toEmbedVideoUrl(
    activeLesson?.videoUrl || course.video_url || ""
  );

  const defaultStudentName =
    profile?.full_name || user?.email?.split("@")[0] || "Student";

  return (
    <Layout>
      <section className="py-12 bg-hero-gradient border-b border-border">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            className="mb-6 text-muted-foreground hover:text-accent gap-2 px-0"
            onClick={() => navigate("/courses")}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Courses
          </Button>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                {isPremium ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender text-charcoal text-xs font-bold uppercase tracking-wider">
                    <Crown className="w-3.5 h-3.5" />
                    Premium · ₹{course.price.toLocaleString("en-IN")}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    Free Course
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-card border border-border text-xs font-medium text-foreground">
                  {course.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-card border border-border text-xs font-medium text-muted-foreground">
                  {course.level}
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-3">
                {course.title}
              </h1>
              <p className="text-primary-foreground/75 max-w-3xl">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 mt-5 text-sm text-primary-foreground/70">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-lavender" />
                  {course.instructor}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-lavender" />
                  {modules.length} Modules
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-accent" />
                  {allLessons.length} Lessons
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border min-w-[280px] space-y-3">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Your Progress</span>
                  <span className="font-bold text-accent">{completionPct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-lavender transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {completedCount} of {allLessons.length} lessons completed
                </p>
              </div>

              {isCourseCompleted && (
                <Button
                  onClick={() => setCertModalOpen(true)}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                >
                  <Award className="w-4 h-4 mr-2" />
                  Download Certificate
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {isCourseCompleted && (
            <div className="mb-8 p-6 rounded-3xl bg-card border border-accent/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-glow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-display font-bold text-foreground">
                    Course Completed! Certificate Unlocked
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    You finished all {allLessons.length} lessons across{" "}
                    {modules.length} modules. Generate and download your certificate now.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setCertModalOpen(true)}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                <Award className="w-4 h-4 mr-2" />
                Get Certificate
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Video / Lesson Content */}
            <div className="lg:col-span-2 space-y-6">
              {lessonUnlocked ? (
                <div className="rounded-3xl bg-card border border-border overflow-hidden">
                  <div className="aspect-video bg-charcoal relative">
                    {video.type === "youtube" ? (
                      <iframe
                        src={video.src}
                        title={activeLesson.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : video.type === "video" ? (
                      <video
                        src={video.src}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                        <PlayCircle className="w-16 h-16 text-accent mb-4" />
                        <p className="font-display font-bold text-xl text-foreground">
                          {activeLesson.title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Read the lesson notes below to complete this module.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-lavender">
                          Lesson {activeLessonIndex + 1} · {activeLesson.duration}
                        </span>
                        <h2 className="text-2xl font-display font-bold text-foreground mt-1">
                          {activeLesson.title}
                        </h2>
                      </div>
                      <Button
                        onClick={() => toggleLessonComplete(activeLesson.id)}
                        className={
                          progress.completedLessons.includes(activeLesson.id)
                            ? "bg-lavender text-charcoal hover:bg-lavender/90 font-semibold"
                            : "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                        }
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        {progress.completedLessons.includes(activeLesson.id)
                          ? "Completed"
                          : "Mark Complete"}
                      </Button>
                    </div>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {activeLesson.content || course.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl bg-card border border-lavender/40 p-10 md:p-14 text-center space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-lavender/15 flex items-center justify-center mx-auto">
                    <Lock className="w-8 h-8 text-lavender" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender/15 text-lavender text-xs font-bold uppercase tracking-wider mb-3">
                      <Crown className="w-3.5 h-3.5" />
                      Premium Lesson Locked
                    </span>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
                      Unlock Full Access to {course.title}
                    </h2>
                    <p className="text-muted-foreground max-w-lg mx-auto">
                      This lesson is part of our Premium track (₹
                      {course.price.toLocaleString("en-IN")}). Preview Lesson 1
                      for free or contact our team to enroll and get full access.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(
                        `Premium Course Enrollment: ${course.title}`
                      )}`}
                    >
                      <Button
                        size="lg"
                        className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                      >
                        Enroll / Request Access
                      </Button>
                    </Link>
                    {!user && (
                      <Link to="/login">
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-lavender/40 hover:border-lavender"
                        >
                          Student Log In
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Module-grouped Curriculum Sidebar */}
            <div className="rounded-3xl bg-card border border-border p-6 h-fit space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-display font-bold text-foreground">
                  Modules & Lessons
                </h3>
                <span className="text-xs text-lavender font-semibold">
                  {modules.length} Modules
                </span>
              </div>

              <div className="space-y-5">
                {modules.map((mod, modIdx) => (
                  <div key={mod.id} className="space-y-2.5">
                    <div className="px-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-lavender">
                        Module {modIdx + 1}
                      </p>
                      <h4 className="font-display font-semibold text-sm text-foreground">
                        {mod.title}
                      </h4>
                      {mod.description && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {mod.description}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      {mod.lessons.map((lesson, idx) => {
                        const unlocked = canAccessLesson(lesson);
                        const completed = progress.completedLessons.includes(
                          lesson.id
                        );
                        const isActive = lesson.id === activeLesson?.id;

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => setActiveLessonId(lesson.id)}
                            className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                              isActive
                                ? "bg-muted border-accent"
                                : "bg-background/50 border-border hover:border-lavender/50"
                            }`}
                          >
                            <div className="mt-0.5 flex-shrink-0">
                              {!unlocked ? (
                                <Lock className="w-4 h-4 text-lavender" />
                              ) : completed ? (
                                <CheckCircle2 className="w-4 h-4 text-accent" />
                              ) : (
                                <Circle className="w-4 h-4 text-muted-foreground" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] text-muted-foreground">
                                  Lesson {idx + 1}
                                </span>
                                <span className="text-[11px] text-muted-foreground">
                                  {lesson.duration}
                                </span>
                              </div>
                              <p className="text-sm font-semibold text-foreground truncate mt-0.5">
                                {lesson.title}
                              </p>
                              {isPremium && lesson.isPreview && (
                                <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent">
                                  Free Preview
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CertificateModal
        open={certModalOpen}
        onOpenChange={setCertModalOpen}
        defaultStudentName={defaultStudentName}
        courseId={course.id}
        courseTitle={course.title}
        courseTier={course.tier}
        instructor={course.instructor}
      />
    </Layout>
  );
};

export default CourseDetail;
