import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  createCourse,
  deleteCourse,
  listCourses,
  toEmbedVideoUrl,
  updateCourse,
} from "@/lib/coursesService";
import {
  deletePortfolioProject,
  listPortfolioProjects,
  savePortfolioProject,
} from "@/lib/siteContentService";
import {
  issueCertificateRecord,
  readIssuedCertificates,
  revokeCertificateRecord,
} from "@/lib/certificateGenerator";

const missingTableError = {
  message: "TypeError: Failed to fetch",
};

vi.mock("@/integrations/supabase/client", () => {
  const chain = {
    select: () => chain,
    order: () => chain,
    eq: () => chain,
    insert: () => ({
      select: () => ({
        single: async () => ({ data: null, error: missingTableError }),
      }),
    }),
    update: () => ({
      eq: () => ({
        select: () => ({
          single: async () => ({ data: null, error: missingTableError }),
        }),
      }),
    }),
    delete: () => ({
      eq: async () => ({ error: missingTableError }),
    }),
    then: (resolve: (val: unknown) => void) =>
      resolve({ data: null, error: missingTableError }),
  };

  return {
    supabase: {
      from: () => chain,
    },
  };
});

describe("coursesService, siteContentService & certificates", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("supports Create, Read, Update, Delete for Free & Premium courses with modules", async () => {
    const initial = await listCourses(true);
    expect(initial.storageMode).toBe("local");
    expect(initial.courses.some((c) => c.tier === "free")).toBe(true);
    expect(initial.courses.some((c) => c.tier === "premium")).toBe(true);

    const created = await createCourse({
      title: "Custom Next.js Bootcamp",
      description: "Build full-stack apps",
      category: "Web Development",
      tier: "premium",
      price: 2999,
      level: "Intermediate",
      duration: "8 Hours",
      instructor: "Harish",
      thumbnail_url: "",
      video_url: "https://youtu.be/SqcY0GlETPk",
      modules: [
        {
          id: "m1",
          title: "Module 1: Setup",
          description: "Basics",
          lessons: [
            {
              id: "l1",
              title: "Intro",
              duration: "10:00",
              videoUrl: "https://youtu.be/SqcY0GlETPk",
              content: "Intro notes",
              isPreview: true,
            },
          ],
        },
      ],
      is_published: true,
    });

    expect(created.course.tier).toBe("premium");
    expect(created.course.price).toBe(2999);
    expect(created.course.modules).toHaveLength(1);
    expect(created.course.lessons).toHaveLength(1);

    const updated = await updateCourse(created.course.id, {
      ...created.course,
      tier: "free",
      price: 500,
    });
    expect(updated.course.tier).toBe("free");
    expect(updated.course.price).toBe(0);

    await deleteCourse(created.course.id);
    const afterDelete = await listCourses(true);
    expect(
      afterDelete.courses.find((c) => c.id === created.course.id)
    ).toBeUndefined();
  });

  it("supports Portfolio CRUD operations", () => {
    const base = listPortfolioProjects();
    expect(base.length).toBeGreaterThan(0);

    const afterAdd = savePortfolioProject({
      title: "Admin Added App",
      category: "Web",
      description: "Created from admin panel",
      tech: ["React", "TypeScript"],
      image: "",
      link: "https://example.com",
    });
    const added = afterAdd.find((p) => p.title === "Admin Added App");
    expect(added).toBeDefined();

    const afterDelete = deletePortfolioProject(added!.id);
    expect(afterDelete.find((p) => p.id === added!.id)).toBeUndefined();
  });

  it("issues and revokes completion certificates", () => {
    const cert = issueCertificateRecord({
      studentName: "Arjun",
      courseId: "seed-free-react",
      courseTitle: "Modern React & TypeScript Foundations",
      courseTier: "free",
      instructor: "Harish",
    });
    expect(cert.certificateId).toMatch(/^CPT-\d{4}-/);
    expect(readIssuedCertificates()).toHaveLength(1);

    revokeCertificateRecord(cert.certificateId);
    expect(readIssuedCertificates()).toHaveLength(0);
  });

  it("converts YouTube URLs to embeddable URLs", () => {
    expect(toEmbedVideoUrl("https://www.youtube.com/watch?v=SqcY0GlETPk")).toEqual({
      type: "youtube",
      src: "https://www.youtube.com/embed/SqcY0GlETPk",
    });
    expect(toEmbedVideoUrl("https://youtu.be/RGOj5yH7evk")).toEqual({
      type: "youtube",
      src: "https://www.youtube.com/embed/RGOj5yH7evk",
    });
  });
});
