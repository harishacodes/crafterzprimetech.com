export type ReviewCategory =
  | "Engineering"
  | "AI & Security"
  | "Design & Media"
  | "Marketing & Support";

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  service: string;
  category: ReviewCategory;
  rating: number;
  highlight: string;
  quote: string;
  date: string;
}

const REVIEWS_STORAGE_KEY = "crafterz_client_reviews_v1";

export const DEFAULT_REVIEWS: ClientReview[] = [
  {
    id: "rev-web",
    name: "Karthik Subramanian",
    role: "Founder",
    company: "Kovai Fresh Basket",
    location: "Coimbatore",
    service: "Website & Development",
    category: "Engineering",
    rating: 5,
    highlight: "3.4x Faster Load",
    quote:
      "Crafterz Prime Tech rebuilt our e-commerce storefront from scratch with clean checkout flows and mobile speed. Orders doubled within the first month after launch.",
    date: "Dec 2025",
  },
  {
    id: "rev-mobile",
    name: "Dr. Nandhini Raj",
    role: "Director",
    company: "PulseCare Clinics",
    location: "Chennai",
    service: "Mobile App Development",
    category: "Engineering",
    rating: 5,
    highlight: "4.8★ App Rating",
    quote:
      "Our patient appointment booking app on Android and iOS feels effortless. Their team handled push reminders, doctor slots, and post-launch updates smoothly.",
    date: "Nov 2025",
  },
  {
    id: "rev-design",
    name: "Ananya Krishnan",
    role: "Product Lead",
    company: "Vela Workspace",
    location: "Bengaluru",
    service: "UI/UX & Creative Design",
    category: "Design & Media",
    rating: 5,
    highlight: "+42% Trial Signups",
    quote:
      "From Figma wireframes and brand guidelines to final interactive prototypes, their UI/UX work gave our SaaS product a refined, Apple-grade look.",
    date: "Oct 2025",
  },
  {
    id: "rev-ai",
    name: "Rohan Mehta",
    role: "Head of Operations",
    company: "FinEdge Desk",
    location: "Mumbai",
    service: "AI & Machine Learning",
    category: "AI & Security",
    rating: 5,
    highlight: "70% Faster Replies",
    quote:
      "Their custom AI support assistant and lead-qualification workflow cut our manual ticket volume dramatically while keeping answers accurate for customers.",
    date: "Jan 2026",
  },
  {
    id: "rev-backend",
    name: "Senthil Kumar",
    role: "CTO",
    company: "LogiTrack Express",
    location: "Tiruppur",
    service: "Backend & Database Development",
    category: "Engineering",
    rating: 5,
    highlight: "99.98% Uptime",
    quote:
      "They redesigned our MySQL schema and REST APIs to handle peak shipment tracking without slowdowns. Clean documentation and zero downtime deployment.",
    date: "Feb 2026",
  },
  {
    id: "rev-security",
    name: "Meera Nair",
    role: "Compliance Manager",
    company: "MedVault Records",
    location: "Kochi",
    service: "Cybersecurity",
    category: "AI & Security",
    rating: 5,
    highlight: "Zero Critical Issues",
    quote:
      "Crafterz Prime Tech ran a thorough vulnerability assessment, locked down authentication tokens, and delivered a clear security hardening checklist.",
    date: "Mar 2026",
  },
  {
    id: "rev-marketing",
    name: "Vikramaditya Rao",
    role: "Managing Partner",
    company: "UrbanNest Realty",
    location: "Hyderabad",
    service: "Digital Marketing",
    category: "Marketing & Support",
    rating: 5,
    highlight: "+185% Qualified Leads",
    quote:
      "Their local SEO structure and Google Ads landing pages transformed our cost per lead. Weekly reporting kept every rupee accountable.",
    date: "Apr 2026",
  },
  {
    id: "rev-video",
    name: "Divya Bharathi",
    role: "Brand Owner",
    company: "KicksZone Apparel",
    location: "Coimbatore",
    service: "Video Editing & Creative Media",
    category: "Design & Media",
    rating: 5,
    highlight: "48h Turnaround",
    quote:
      "Our product launch Reels and motion graphics promos looked studio-grade. Consistent hooks, crisp pacing, and delivered on time every week.",
    date: "May 2026",
  },
  {
    id: "rev-support",
    name: "Aravindhan P.",
    role: "Operations Lead",
    company: "Apex Freight Solutions",
    location: "Salem",
    service: "IT & Digital Support",
    category: "Marketing & Support",
    rating: 5,
    highlight: "15 hrs/wk Saved",
    quote:
      "Between automated reporting, clean data processing, and proactive site maintenance, having Crafterz Prime Tech as our IT partner keeps operations stress-free.",
    date: "Jun 2026",
  },
];

export function listReviews(): ClientReview[] {
  try {
    localStorage.removeItem(REVIEWS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_REVIEWS;
}

export function getAverageRating(reviews: ClientReview[]): string {
  if (reviews.length === 0) return "5.0";
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return avg.toFixed(1);
}
