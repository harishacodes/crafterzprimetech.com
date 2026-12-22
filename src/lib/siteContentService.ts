import { supabase } from "@/integrations/supabase/client";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export interface EnquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  service_interested: string | null;
  status: string;
  created_at: string;
}

const SERVICES_KEY = "crafterz_services_v4";
const ENQUIRIES_KEY = "crafterz_enquiries_local_v1";

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "web",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=75&w=800&h=600",
    title: "Website & Development",
    description:
      "End-to-end websites, web apps, e-commerce platforms, and custom software engineered for speed, scale, and conversions.",
    features: [
      "Website Development",
      "Web Application Development",
      "Full Stack Development",
      "E-commerce Development",
      "Custom Software Development",
      "Landing Page Development",
      "API Development & Integration",
    ],
  },
  {
    id: "mobile",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=75&w=800&h=600",
    title: "Mobile App Development",
    description:
      "High-performance Android, iOS, cross-platform apps, and PWAs backed by dedicated maintenance and support.",
    features: [
      "Android App Development",
      "iOS App Development",
      "Cross-Platform App Development",
      "Progressive Web Apps (PWA)",
      "App Maintenance & Support",
    ],
  },
  {
    id: "design",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=75&w=800&h=600",
    title: "UI/UX & Creative Design",
    description:
      "User-first digital interfaces, wireframes, prototypes, graphic design, and distinctive brand identities.",
    features: [
      "UI/UX Design",
      "Website UI Design",
      "Mobile App UI Design",
      "Wireframing & Prototyping",
      "Graphic Design",
      "Branding & Logo Design",
    ],
  },
  {
    id: "ai",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=75&w=800&h=600",
    title: "AI & Machine Learning",
    description:
      "Intelligent applications, chatbots, generative AI, automation workflows, and actionable data analytics.",
    features: [
      "AI-Powered Applications",
      "AI Chatbot Development",
      "Machine Learning Solutions",
      "Generative AI Integration",
      "AI Automation",
      "Data Analytics & Visualization",
    ],
  },
  {
    id: "backend",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=75&w=800&h=600",
    title: "Backend & Database Development",
    description:
      "Scalable server architectures, REST APIs, database engineering, and seamless third-party system integrations.",
    features: [
      "Backend Development",
      "REST API Development",
      "Database Design",
      "MongoDB Development",
      "MySQL Development",
      "System Integration",
    ],
  },
  {
    id: "security",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=75&w=800&h=600",
    title: "Cybersecurity",
    description:
      "Comprehensive website and application protection through security audits, vulnerability testing, and secure auth.",
    features: [
      "Website Security",
      "Application Security",
      "Security Auditing",
      "Vulnerability Assessment",
      "Data Protection",
      "Secure Authentication",
    ],
  },
  {
    id: "marketing",
    image:
      "https://images.unsplash.com/photo-1460925895917-afbe65ae8364?auto=format&fit=crop&q=75&w=800&h=600",
    title: "Digital Marketing",
    description:
      "Data-driven SEO, Google Ads, social media, and content strategies designed to grow traffic and brand authority.",
    features: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Google Ads Management",
      "Content Marketing",
      "Brand Promotion",
      "Digital Marketing Strategy",
    ],
  },
  {
    id: "video",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=75&w=800&h=600",
    title: "Video Editing & Creative Media",
    description:
      "Engaging promotional edits, viral Reels & Shorts, motion graphics, social creatives, and AI video production.",
    features: [
      "Professional Video Editing",
      "Reels & Shorts Editing",
      "Promotional Videos",
      "Motion Graphics",
      "Social Media Creatives",
      "AI Video Creation",
    ],
  },
  {
    id: "support",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=75&w=800&h=600",
    title: "IT & Digital Support",
    description:
      "Reliable business automation, data processing, website maintenance, technical support, and IT consulting.",
    features: [
      "Data Entry Services",
      "Data Processing",
      "Business Automation",
      "Technical Support",
      "Website Maintenance",
      "IT Consulting",
    ],
  },
];

function readJson<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}

export function listServices(): ServiceItem[] {
  return readJson(SERVICES_KEY, DEFAULT_SERVICES);
}

export function saveServiceItem(
  service: Omit<ServiceItem, "id"> & { id?: string }
): ServiceItem[] {
  const existing = listServices();
  if (service.id && existing.some((s) => s.id === service.id)) {
    const updated = existing.map((s) =>
      s.id === service.id ? ({ ...service, id: service.id } as ServiceItem) : s
    );
    writeJson(SERVICES_KEY, updated);
    return updated;
  }
  const created: ServiceItem = {
    ...service,
    id:
      service.id ||
      service.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") ||
      `srv-${Date.now()}`,
  };
  const next = [created, ...existing];
  writeJson(SERVICES_KEY, next);
  return next;
}

export function deleteServiceItem(id: string): ServiceItem[] {
  const next = listServices().filter((s) => s.id !== id);
  writeJson(SERVICES_KEY, next);
  return next;
}

// Enquiries (Supabase + localStorage mirror)
export function recordLocalEnquiry(
  enquiry: Omit<EnquiryItem, "id" | "status" | "created_at">
): void {
  const existing = readJson<EnquiryItem>(ENQUIRIES_KEY, []);
  const entry: EnquiryItem = {
    ...enquiry,
    id: `enq-${Date.now()}`,
    status: "pending",
    created_at: new Date().toISOString(),
  };
  writeJson(ENQUIRIES_KEY, [entry, ...existing]);
}

export async function listAllEnquiries(): Promise<EnquiryItem[]> {
  const local = readJson<EnquiryItem>(ENQUIRIES_KEY, []);
  try {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data) && data.length > 0) {
      const merged = [...(data as EnquiryItem[])];
      for (const l of local) {
        if (!merged.some((m) => m.email === l.email && m.subject === l.subject)) {
          merged.push(l);
        }
      }
      return merged;
    }
  } catch {
    // Fallback to local enquiries
  }
  return local;
}

export async function updateEnquiryStatus(
  id: string,
  status: string
): Promise<void> {
  const local = readJson<EnquiryItem>(ENQUIRIES_KEY, []);
  writeJson(
    ENQUIRIES_KEY,
    local.map((e) => (e.id === id ? { ...e, status } : e))
  );
  try {
    await supabase.from("enquiries").update({ status }).eq("id", id);
  } catch {
    // Ignore if local-only or RLS blocks non-Supabase admin session
  }
}

export async function deleteEnquiryItem(id: string): Promise<void> {
  const local = readJson<EnquiryItem>(ENQUIRIES_KEY, []);
  writeJson(
    ENQUIRIES_KEY,
    local.filter((e) => e.id !== id)
  );
  try {
    await supabase.from("enquiries").delete().eq("id", id);
  } catch {
    // Ignore if local-only
  }
}
