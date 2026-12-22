import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

export type CourseTier = "free" | "premium";
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  content: string;
  isPreview?: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  description?: string;
  lessons: CourseLesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  tier: CourseTier;
  price: number;
  level: CourseLevel;
  duration: string;
  instructor: string;
  thumbnail_url: string;
  video_url: string;
  modules: CourseModule[];
  lessons: CourseLesson[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export type CourseInput = Omit<
  Course,
  "id" | "created_at" | "updated_at" | "lessons"
> & {
  lessons?: CourseLesson[];
};

export interface CourseListResult {
  courses: Course[];
  storageMode: "supabase" | "local";
}

export interface StudentProgress {
  completedLessons: string[];
  hasPremiumAccess: boolean;
}

const LOCAL_COURSES_KEY = "crafterz_courses_v2";
const LOCAL_PROGRESS_PREFIX = "crafterz_course_progress_v1_";

const DEFAULT_THUMBNAIL =
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80";

export function flattenModulesToLessons(modules: CourseModule[]): CourseLesson[] {
  return modules.flatMap((mod) => mod.lessons || []);
}

const SEED_COURSES_RAW: Array<Omit<Course, "lessons">> = [
  {
    id: "seed-free-react",
    title: "Modern React & TypeScript Foundations",
    description:
      "Master React hooks, component architecture, Tailwind CSS, and strict TypeScript from scratch with hands-on mini projects.",
    category: "Web Development",
    tier: "free",
    price: 0,
    level: "Beginner",
    duration: "4h 30m",
    instructor: "Harish",
    thumbnail_url:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
    video_url: "https://www.youtube.com/watch?v=SqcY0GlETPk",
    modules: [
      {
        id: "mod-react-1",
        title: "Module 1: Core Foundations",
        description: "Workspace setup, JSX, and strict TypeScript props.",
        lessons: [
          {
            id: "l1",
            title: "Course Overview & Vite Setup",
            duration: "14:20",
            videoUrl: "https://www.youtube.com/watch?v=SqcY0GlETPk",
            content:
              "Set up a lightning-fast React + TypeScript workspace using Vite and understand folder structure, JSX, and strict typing.",
            isPreview: true,
          },
          {
            id: "l2",
            title: "Components, Props & State",
            duration: "24:10",
            videoUrl: "https://www.youtube.com/watch?v=SqcY0GlETPk",
            content:
              "Learn how reusable UI components work, how to type props with TypeScript interfaces, and manage local state cleanly.",
            isPreview: true,
          },
        ],
      },
      {
        id: "mod-react-2",
        title: "Module 2: Hooks & Real APIs",
        description: "Effects, custom hooks, and async data fetching.",
        lessons: [
          {
            id: "l3",
            title: "Hooks & API Data Fetching",
            duration: "28:45",
            videoUrl: "https://www.youtube.com/watch?v=SqcY0GlETPk",
            content:
              "Use useEffect, custom hooks, and async patterns to connect your React frontend to real REST and Supabase APIs.",
            isPreview: true,
          },
        ],
      },
    ],
    is_published: true,
    created_at: "2026-01-15T10:00:00.000Z",
    updated_at: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "seed-free-uiux",
    title: "UI/UX Design Systems with Figma",
    description:
      "Learn color theory, typography hierarchies, dark-mode contrast, and responsive auto-layout prototyping in Figma.",
    category: "UI/UX Design",
    tier: "free",
    price: 0,
    level: "Beginner",
    duration: "3h 15m",
    instructor: "Dhivya",
    thumbnail_url:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80",
    video_url: "https://www.youtube.com/watch?v=FTFaQWZBqQ8",
    modules: [
      {
        id: "mod-uiux-1",
        title: "Module 1: Design Fundamentals",
        description: "Typography, contrast, and scalable Figma tokens.",
        lessons: [
          {
            id: "u1",
            title: "Visual Hierarchy & Contrast",
            duration: "18:00",
            videoUrl: "https://www.youtube.com/watch?v=FTFaQWZBqQ8",
            content:
              "Understand spacing grids, readable dark-mode surfaces, and accent color balance for modern SaaS products.",
            isPreview: true,
          },
          {
            id: "u2",
            title: "Building Reusable Component Tokens",
            duration: "26:30",
            videoUrl: "https://www.youtube.com/watch?v=FTFaQWZBqQ8",
            content:
              "Create scalable button variants, cards, and form inputs with Figma variables.",
            isPreview: true,
          },
        ],
      },
    ],
    is_published: true,
    created_at: "2026-01-16T10:00:00.000Z",
    updated_at: "2026-01-16T10:00:00.000Z",
  },
  {
    id: "seed-free-git",
    title: "Git, GitHub & Modern Deployment Workflow",
    description:
      "Ship confidently with branching strategies, pull requests, environment secrets, and automated CI/CD previews.",
    category: "Cloud Solutions",
    tier: "free",
    price: 0,
    level: "Beginner",
    duration: "2h 10m",
    instructor: "Kadhar",
    thumbnail_url:
      "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=900&q=80",
    video_url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
    modules: [
      {
        id: "mod-git-1",
        title: "Module 1: Git Essentials",
        description: "Branching, PR reviews, and deployment pipelines.",
        lessons: [
          {
            id: "g1",
            title: "Git Internals & Branching",
            duration: "19:40",
            videoUrl: "https://www.youtube.com/watch?v=RGOj5yH7evk",
            content:
              "Master feature branches, rebasing, resolving merge conflicts, and clean commit history.",
            isPreview: true,
          },
        ],
      },
    ],
    is_published: true,
    created_at: "2026-01-17T10:00:00.000Z",
    updated_at: "2026-01-17T10:00:00.000Z",
  },
  {
    id: "seed-prem-fullstack",
    title: "Full-Stack SaaS Engineering (React + Node + Supabase)",
    description:
      "Build, secure, and deploy a production multi-tenant SaaS platform with auth, row-level security, webhooks, and analytics.",
    category: "Web Development",
    tier: "premium",
    price: 1999,
    level: "Intermediate",
    duration: "14h 00m",
    instructor: "Manogar",
    thumbnail_url:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    video_url: "https://www.youtube.com/watch?v=SqcY0GlETPk",
    modules: [
      {
        id: "mod-prem-fs-1",
        title: "Module 1: System Design & Auth",
        description: "Database modeling, JWT auth, and RLS policies.",
        lessons: [
          {
            id: "p1",
            title: "Architecture & Database Schema (Free Preview)",
            duration: "22:15",
            videoUrl: "https://www.youtube.com/watch?v=SqcY0GlETPk",
            content:
              "Design scalable Postgres schemas, role-based access control, and clean API boundaries.",
            isPreview: true,
          },
          {
            id: "p2",
            title: "Authentication & Role-Based Security",
            duration: "35:40",
            videoUrl: "https://www.youtube.com/watch?v=SqcY0GlETPk",
            content:
              "Implement JWT auth, protected admin routes, and PostgreSQL RLS policies from scratch.",
            isPreview: false,
          },
        ],
      },
      {
        id: "mod-prem-fs-2",
        title: "Module 2: Production Launch",
        description: "Billing webhooks, monitoring, and zero-downtime deploys.",
        lessons: [
          {
            id: "p3",
            title: "Payments, Emails & Production Monitoring",
            duration: "41:10",
            videoUrl: "https://www.youtube.com/watch?v=SqcY0GlETPk",
            content:
              "Integrate transactional emails, error tracking, and zero-downtime cloud deployments.",
            isPreview: false,
          },
        ],
      },
    ],
    is_published: true,
    created_at: "2026-01-18T10:00:00.000Z",
    updated_at: "2026-01-18T10:00:00.000Z",
  },
  {
    id: "seed-prem-ai",
    title: "Applied AI & LLM Engineering Bootcamp",
    description:
      "Build production AI agents, RAG knowledge pipelines, structured tool-calling apps, and fast vector search backends.",
    category: "AI & Machine Learning",
    tier: "premium",
    price: 2499,
    level: "Advanced",
    duration: "12h 30m",
    instructor: "Mark",
    thumbnail_url:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    video_url: "https://www.youtube.com/watch?v=aircAruvnKk",
    modules: [
      {
        id: "mod-prem-ai-1",
        title: "Module 1: LLM Core & Prompt Engineering",
        description: "Tokens, context windows, and structured JSON outputs.",
        lessons: [
          {
            id: "a1",
            title: "LLM Foundations & Prompt Systems (Free Preview)",
            duration: "20:00",
            videoUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
            content:
              "Understand tokenization, context windows, and deterministic structured outputs.",
            isPreview: true,
          },
        ],
      },
      {
        id: "mod-prem-ai-2",
        title: "Module 2: Vector Search & RAG",
        description: "Document chunking, embeddings, and retrieval evals.",
        lessons: [
          {
            id: "a2",
            title: "Vector Embeddings & RAG Pipelines",
            duration: "38:50",
            videoUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
            content:
              "Chunk documents, index embeddings in pgvector, and evaluate retrieval precision.",
            isPreview: false,
          },
        ],
      },
    ],
    is_published: true,
    created_at: "2026-01-19T10:00:00.000Z",
    updated_at: "2026-01-19T10:00:00.000Z",
  },
  {
    id: "seed-prem-mobile",
    title: "Cross-Platform Mobile Apps with React Native",
    description:
      "Ship high-FPS iOS & Android apps with smooth animations, offline storage, push notifications, and app-store readiness.",
    category: "Mobile Development",
    tier: "premium",
    price: 1499,
    level: "Intermediate",
    duration: "10h 45m",
    instructor: "Harish",
    thumbnail_url:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80",
    video_url: "https://www.youtube.com/watch?v=0-S5a0eXPoc",
    modules: [
      {
        id: "mod-prem-mob-1",
        title: "Module 1: Expo & Navigation",
        description: "Native gestures, Expo Router, and theming.",
        lessons: [
          {
            id: "m1",
            title: "Expo & Navigation Architecture (Free Preview)",
            duration: "25:10",
            videoUrl: "https://www.youtube.com/watch?v=0-S5a0eXPoc",
            content:
              "Configure Expo Router, native gestures, and theme tokens for iOS & Android.",
            isPreview: true,
          },
          {
            id: "m2",
            title: "Offline Sync & Push Notifications",
            duration: "33:20",
            videoUrl: "https://www.youtube.com/watch?v=0-S5a0eXPoc",
            content:
              "Persist user data offline and deliver real-time push alerts reliably.",
            isPreview: false,
          },
        ],
      },
    ],
    is_published: true,
    created_at: "2026-01-20T10:00:00.000Z",
    updated_at: "2026-01-20T10:00:00.000Z",
  },
];

const SEED_COURSES: Course[] = SEED_COURSES_RAW.map((c) => ({
  ...c,
  lessons: flattenModulesToLessons(c.modules),
}));

function isMissingTableError(error: unknown): boolean {
  if (!error) return false;
  if (error instanceof TypeError) return true;
  if (typeof error !== "object") {
    const str = String(error).toLowerCase();
    return str.includes("failed to fetch") || str.includes("network");
  }
  const err = error as { code?: string; message?: string };
  const msg = (err.message || "").toLowerCase();
  return (
    err.code === "42P01" ||
    err.code === "PGRST205" ||
    msg.includes("does not exist") ||
    msg.includes("schema cache") ||
    msg.includes("could not find the table") ||
    msg.includes("failed to fetch") ||
    msg.includes("networkerror") ||
    msg.includes("network request failed") ||
    msg.includes("fetch")
  );
}

function normalizeLessons(raw: unknown): CourseLesson[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item, idx) => {
    const lesson = (item || {}) as Partial<CourseLesson>;
    return {
      id: lesson.id || `lesson-${idx + 1}`,
      title: lesson.title || `Lesson ${idx + 1}`,
      duration: lesson.duration || "10:00",
      videoUrl: lesson.videoUrl || "",
      content: lesson.content || "",
      isPreview: Boolean(lesson.isPreview),
    };
  });
}

function normalizeModules(rawModules: unknown, rawLessons: unknown): CourseModule[] {
  if (Array.isArray(rawModules) && rawModules.length > 0) {
    return rawModules.map((mod, idx) => {
      const m = (mod || {}) as Partial<CourseModule>;
      return {
        id: m.id || `mod-${idx + 1}`,
        title: m.title || `Module ${idx + 1}`,
        description: m.description || "",
        lessons: normalizeLessons(m.lessons),
      };
    });
  }

  // Support storing { modules: [...] } inside Supabase `lessons` jsonb column
  if (
    rawLessons &&
    typeof rawLessons === "object" &&
    !Array.isArray(rawLessons) &&
    Array.isArray((rawLessons as { modules?: unknown }).modules)
  ) {
    return normalizeModules((rawLessons as { modules: unknown }).modules, []);
  }

  const flatLessons = normalizeLessons(rawLessons);
  if (flatLessons.length > 0) {
    return [
      {
        id: "mod-1",
        title: "Module 1: Course Curriculum",
        description: "",
        lessons: flatLessons,
      },
    ];
  }

  return [];
}

function normalizeCourseRow(row: Record<string, unknown>): Course {
  const modules = normalizeModules(row.modules, row.lessons);
  return {
    id: String(row.id),
    title: String(row.title || ""),
    description: String(row.description || ""),
    category: String(row.category || "Web Development"),
    tier: row.tier === "premium" ? "premium" : "free",
    price: Number(row.price || 0),
    level:
      row.level === "Intermediate" || row.level === "Advanced"
        ? row.level
        : "Beginner",
    duration: String(row.duration || "2 Hours"),
    instructor: String(row.instructor || "Crafterz Prime Tech"),
    thumbnail_url: String(row.thumbnail_url || DEFAULT_THUMBNAIL),
    video_url: String(row.video_url || ""),
    modules,
    lessons: flattenModulesToLessons(modules),
    is_published: row.is_published !== false,
    created_at: String(row.created_at || new Date().toISOString()),
    updated_at: String(row.updated_at || new Date().toISOString()),
  };
}

function readLocalCourses(): Course[] {
  try {
    const raw = localStorage.getItem(LOCAL_COURSES_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_COURSES_KEY, JSON.stringify(SEED_COURSES));
      return SEED_COURSES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((c) => normalizeCourseRow(c as Record<string, unknown>));
    }
  } catch {
    // Fallback to defaults if storage is malformed
  }
  return SEED_COURSES;
}

function writeLocalCourses(courses: Course[]): void {
  localStorage.setItem(LOCAL_COURSES_KEY, JSON.stringify(courses));
}

function resolveModulesFromInput(input: CourseInput): CourseModule[] {
  if (input.modules && input.modules.length > 0) {
    return input.modules;
  }
  if (input.lessons && input.lessons.length > 0) {
    return [
      {
        id: "mod-1",
        title: "Module 1: Course Curriculum",
        description: "",
        lessons: input.lessons,
      },
    ];
  }
  return [];
}

export async function listCourses(includeUnpublished = false): Promise<CourseListResult> {
  try {
    let query = supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false });

    if (!includeUnpublished) {
      query = query.eq("is_published", true);
    }

    const { data, error } = await query;

    if (error) {
      if (isMissingTableError(error)) {
        const local = readLocalCourses();
        return {
          courses: includeUnpublished ? local : local.filter((c) => c.is_published),
          storageMode: "local",
        };
      }
      throw new Error(error.message);
    }

    return {
      courses: (data || []).map((row) =>
        normalizeCourseRow(row as unknown as Record<string, unknown>)
      ),
      storageMode: "supabase",
    };
  } catch (err) {
    if (isMissingTableError(err)) {
      const local = readLocalCourses();
      return {
        courses: includeUnpublished ? local : local.filter((c) => c.is_published),
        storageMode: "local",
      };
    }
    const local = readLocalCourses();
    return {
      courses: includeUnpublished ? local : local.filter((c) => c.is_published),
      storageMode: "local",
    };
  }
}

export async function getCourseById(id: string): Promise<Course | null> {
  const { courses } = await listCourses(true);
  return courses.find((c) => c.id === id) || null;
}

export async function createCourse(
  input: CourseInput,
  userId?: string
): Promise<{ course: Course; storageMode: "supabase" | "local" }> {
  const modules = resolveModulesFromInput(input);
  const flatLessons = flattenModulesToLessons(modules);

  const payload = {
    title: input.title.trim(),
    description: input.description.trim(),
    category: input.category,
    tier: input.tier,
    price: input.tier === "premium" ? Math.max(0, Number(input.price) || 0) : 0,
    level: input.level,
    duration: input.duration.trim() || "2 Hours",
    instructor: input.instructor.trim() || "Crafterz Prime Tech",
    thumbnail_url: input.thumbnail_url.trim() || DEFAULT_THUMBNAIL,
    video_url: input.video_url.trim(),
    lessons: { modules } as unknown as Json,
    is_published: input.is_published,
    created_by: userId ?? null,
  };

  const saveLocalCourse = () => {
    const now = new Date().toISOString();
    const created: Course = {
      ...input,
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `course-${Date.now()}`,
      price: payload.price,
      thumbnail_url: payload.thumbnail_url,
      modules,
      lessons: flatLessons,
      created_at: now,
      updated_at: now,
    };
    const existing = readLocalCourses();
    writeLocalCourses([created, ...existing]);
    return { course: created, storageMode: "local" as const };
  };

  try {
    const { data, error } = await supabase
      .from("courses")
      .insert([payload])
      .select()
      .single();

    if (error) {
      if (isMissingTableError(error)) {
        return saveLocalCourse();
      }
      throw new Error(error.message);
    }

    return {
      course: normalizeCourseRow(data as unknown as Record<string, unknown>),
      storageMode: "supabase",
    };
  } catch (err) {
    if (isMissingTableError(err)) {
      return saveLocalCourse();
    }
    throw err instanceof Error ? err : new Error("Failed to create course.");
  }
}

export async function updateCourse(
  id: string,
  input: CourseInput
): Promise<{ course: Course; storageMode: "supabase" | "local" }> {
  const modules = resolveModulesFromInput(input);
  const flatLessons = flattenModulesToLessons(modules);

  const payload = {
    title: input.title.trim(),
    description: input.description.trim(),
    category: input.category,
    tier: input.tier,
    price: input.tier === "premium" ? Math.max(0, Number(input.price) || 0) : 0,
    level: input.level,
    duration: input.duration.trim() || "2 Hours",
    instructor: input.instructor.trim() || "Crafterz Prime Tech",
    thumbnail_url: input.thumbnail_url.trim() || DEFAULT_THUMBNAIL,
    video_url: input.video_url.trim(),
    lessons: { modules } as unknown as Json,
    is_published: input.is_published,
  };

  const updateLocalCourse = () => {
    const existing = readLocalCourses();
    const now = new Date().toISOString();
    let updatedCourse: Course | null = null;
    const next = existing.map((course) => {
      if (course.id !== id) return course;
      updatedCourse = {
        ...course,
        ...input,
        price: payload.price,
        thumbnail_url: payload.thumbnail_url,
        modules,
        lessons: flatLessons,
        updated_at: now,
      };
      return updatedCourse;
    });
    if (!updatedCourse) {
      throw new Error("Course not found.");
    }
    writeLocalCourses(next);
    return { course: updatedCourse, storageMode: "local" as const };
  };

  try {
    const { data, error } = await supabase
      .from("courses")
      .update(payload)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (isMissingTableError(error)) {
        return updateLocalCourse();
      }
      throw new Error(error.message);
    }

    return {
      course: normalizeCourseRow(data as unknown as Record<string, unknown>),
      storageMode: "supabase",
    };
  } catch (err) {
    if (isMissingTableError(err)) {
      return updateLocalCourse();
    }
    throw err instanceof Error ? err : new Error("Failed to update course.");
  }
}

export async function deleteCourse(
  id: string
): Promise<{ storageMode: "supabase" | "local" }> {
  const deleteLocalCourse = () => {
    const existing = readLocalCourses();
    writeLocalCourses(existing.filter((c) => c.id !== id));
    return { storageMode: "local" as const };
  };

  try {
    const { error } = await supabase.from("courses").delete().eq("id", id);

    if (error) {
      if (isMissingTableError(error)) {
        return deleteLocalCourse();
      }
      throw new Error(error.message);
    }

    return { storageMode: "supabase" };
  } catch (err) {
    if (isMissingTableError(err)) {
      return deleteLocalCourse();
    }
    throw err instanceof Error ? err : new Error("Failed to delete course.");
  }
}

function getLocalProgressKey(userId: string, courseId: string): string {
  return `${LOCAL_PROGRESS_PREFIX}${userId}_${courseId}`;
}

export async function getStudentProgress(
  courseId: string,
  userId?: string
): Promise<StudentProgress> {
  const effectiveUserId = userId || "guest";
  const localFallback = (): StudentProgress => {
    try {
      const raw = localStorage.getItem(getLocalProgressKey(effectiveUserId, courseId));
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StudentProgress>;
        return {
          completedLessons: Array.isArray(parsed.completedLessons)
            ? parsed.completedLessons
            : [],
          hasPremiumAccess: Boolean(parsed.hasPremiumAccess),
        };
      }
    } catch {
      // Ignore malformed storage
    }
    return { completedLessons: [], hasPremiumAccess: false };
  };

  if (!userId) return localFallback();

  try {
    const { data, error } = await supabase
      .from("enrollments")
      .select("*")
      .eq("user_id", userId)
      .eq("course_id", courseId)
      .maybeSingle();

    if (error || !data) {
      return localFallback();
    }

    return {
      completedLessons: Array.isArray(data.completed_lessons)
        ? (data.completed_lessons as string[])
        : [],
      hasPremiumAccess: Boolean(data.has_premium_access),
    };
  } catch {
    return localFallback();
  }
}

export async function saveStudentProgress(
  courseId: string,
  progress: StudentProgress,
  userId?: string
): Promise<void> {
  const effectiveUserId = userId || "guest";
  localStorage.setItem(
    getLocalProgressKey(effectiveUserId, courseId),
    JSON.stringify(progress)
  );

  if (!userId) return;

  try {
    await supabase.from("enrollments").upsert(
      {
        user_id: userId,
        course_id: courseId,
        completed_lessons: progress.completedLessons as unknown as Json,
        has_premium_access: progress.hasPremiumAccess,
      },
      { onConflict: "user_id,course_id" }
    );
  } catch {
    // Local fallback already persisted
  }
}

export function toEmbedVideoUrl(url: string): {
  type: "youtube" | "video" | "none";
  src: string;
} {
  const trimmed = url.trim();
  if (!trimmed) return { type: "none", src: "" };

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) {
        return { type: "youtube", src: trimmed };
      }
      const videoId = parsed.searchParams.get("v");
      if (videoId) {
        return {
          type: "youtube",
          src: `https://www.youtube.com/embed/${videoId}`,
        };
      }
    }
    if (host === "youtu.be") {
      const videoId = parsed.pathname.slice(1);
      if (videoId) {
        return {
          type: "youtube",
          src: `https://www.youtube.com/embed/${videoId}`,
        };
      }
    }
  } catch {
    return { type: "none", src: "" };
  }

  return { type: "video", src: trimmed };
}
