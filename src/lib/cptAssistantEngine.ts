export interface CptMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  action?: {
    label: string;
    to: string;
  };
}

export const QUICK_PROMPTS = [
  "What services do you offer?",
  "Website & app timeline?",
  "How does pricing work?",
  "What tech stack do you use?",
  "Do I get full source code & NDA?",
];

interface KnowledgeRule {
  keywords: string[];
  reply: string;
  action?: { label: string; to: string };
}

const KNOWLEDGE_BASE: KnowledgeRule[] = [
  {
    keywords: ["hi", "hello", "hey", "vanakkam", "hai", "hii", "morning", "evening"],
    reply:
      "Hi! I'm CPT, the Crafterz Prime Tech assistant. Ask me anything about our 9 service divisions, development tech stack, timelines, pricing, or how to start your project.",
    action: { label: "Explore Services", to: "/services" },
  },
  {
    keywords: ["website", "web dev", "landing", "ecommerce", "e-commerce", "full stack", "fullstack", "custom software"],
    reply:
      "Under Website & Development, we build Website Development, Web Application Development, Full Stack Development, E-commerce Development, Custom Software, Landing Pages, and API Integrations using React, Next.js, TypeScript, Node.js, and modern databases. Business websites typically deliver in 5–7 business days, and full-stack apps in 2–6 weeks.",
    action: { label: "Start Website Enquiry", to: "/enquiry?service=Website%20%26%20Development" },
  },
  {
    keywords: ["mobile", "android", "ios", "app", "flutter", "react native", "pwa"],
    reply:
      "Our Mobile App Development division builds Android Apps, iOS Apps, Cross-Platform Apps (React Native / Flutter), Progressive Web Apps (PWA), plus ongoing App Maintenance & Support. Starter mobile MVPs take ~2–3 weeks and full-featured builds take 4–10 weeks.",
    action: { label: "Mobile App Enquiry", to: "/enquiry?service=Mobile%20App%20Development" },
  },
  {
    keywords: ["ui", "ux", "design", "figma", "logo", "brand", "graphic", "wireframe", "prototype"],
    reply:
      "Our UI/UX & Creative Design team handles UI/UX Design, Website & Mobile App UI Design, Wireframing & Interactive Prototyping in Figma, Graphic Design, and Branding & Logo Design—usually delivered in 5–14 days.",
    action: { label: "UI/UX Design Enquiry", to: "/enquiry?service=UI%2FUX%20%26%20Creative%20Design" },
  },
  {
    keywords: ["ai", "ml", "machine learning", "chatbot", "gpt", "llm", "generative", "automation", "analytics"],
    reply:
      "In AI & Machine Learning, we build AI-Powered Applications, AI Chatbots, Machine Learning Solutions, Generative AI Integrations, AI Automation workflows, and Data Analytics & Visualization dashboards. Chatbots & automation launch in 1–2 weeks; custom ML apps take 2–8 weeks.",
    action: { label: "AI & ML Enquiry", to: "/enquiry?service=AI%20%26%20Machine%20Learning" },
  },
  {
    keywords: ["backend", "database", "api", "mongodb", "mysql", "postgres", "sql", "server", "integration"],
    reply:
      "Our Backend & Database Development covers scalable Backend Development, REST API Development, Database Design, MongoDB, MySQL, PostgreSQL, and third-party System Integrations engineered for high security and speed.",
    action: { label: "Backend Enquiry", to: "/enquiry?service=Backend%20%26%20Database%20Development" },
  },
  {
    keywords: ["security", "cyber", "hack", "audit", "vulnerability", "auth", "ssl", "protect"],
    reply:
      "Our Cybersecurity services include Website Security, Application Security, Security Auditing, Vulnerability Assessment, Data Protection, and Secure Authentication (OAuth/JWT/RBAC) to harden your product before and after launch.",
    action: { label: "Cybersecurity Enquiry", to: "/enquiry?service=Cybersecurity" },
  },
  {
    keywords: ["marketing", "seo", "google ads", "ads", "social media", "promotion", "traffic", "rank"],
    reply:
      "Our Digital Marketing team manages Technical & On-Page SEO, Social Media Marketing, Google Ads Management, Content Marketing, Brand Promotion, and full Digital Marketing Strategy. Paid ads bring immediate traffic; SEO compounds over 6–12 weeks with monthly reporting.",
    action: { label: "Marketing Enquiry", to: "/enquiry?service=Digital%20Marketing" },
  },
  {
    keywords: ["video", "reel", "reels", "shorts", "edit", "editing", "motion", "promo", "creative media"],
    reply:
      "Our Video Editing & Creative Media team delivers Professional Video Editing, Reels & Shorts Editing, Promotional Videos, Motion Graphics, Social Media Creatives, and AI Video Creation—with fast 48–72 hour turnarounds.",
    action: { label: "Video Media Enquiry", to: "/enquiry?service=Video%20Editing%20%26%20Creative%20Media" },
  },
  {
    keywords: ["support", "data entry", "maintenance", "it", "consulting", "data processing"],
    reply:
      "Under IT & Digital Support, we handle Data Entry Services, Data Processing, Business Automation, Technical Support, Website Maintenance, and IT Consulting on flexible project or monthly retainer plans.",
    action: { label: "IT Support Enquiry", to: "/enquiry?service=IT%20%26%20Digital%20Support" },
  },
  {
    keywords: ["service", "offer", "do you do", "enna", "capabilities", "division"],
    reply:
      "Crafterz Prime Tech offers 9 core service divisions: (1) Website & Development, (2) Mobile App Development, (3) UI/UX & Creative Design, (4) AI & Machine Learning, (5) Backend & Database Development, (6) Cybersecurity, (7) Digital Marketing, (8) Video Editing & Creative Media, and (9) IT & Digital Support.",
    action: { label: "Browse All 9 Services", to: "/services" },
  },
  {
    keywords: ["stack", "tech", "language", "framework", "react", "node", "python", "next"],
    reply:
      "We build with modern production stacks: React, Next.js, TypeScript, Tailwind CSS on frontend; Node.js, Express, Python, Django on backend; React Native & Flutter for mobile; MongoDB, MySQL & PostgreSQL for databases; plus OpenAI/LLM APIs, Figma, and Premiere Pro.",
    action: { label: "View Our Services", to: "/services" },
  },
  {
    keywords: ["price", "cost", "rate", "budget", "charge", "quote", "payment", "milestone", "pricing"],
    reply:
      "Our pricing is transparent and scope-based. Software projects follow simple milestone billing (kickoff deposit + stage sign-offs), while SEO/Marketing, Video Editing, and IT Support offer flexible monthly retainers. Use our interactive Timeline & Scope Estimator to preview packages!",
    action: { label: "Open Pricing & Estimator", to: "/pricing" },
  },
  {
    keywords: ["time", "timeline", "long", "days", "weeks", "delivery", "fast", "duration"],
    reply:
      "Typical timelines: Business Websites & Landing Pages take 5–7 business days; Full-Stack Web Apps take 2–6 weeks; Mobile Apps take 3–10 weeks; Reels & Video Edits take 48–72 hours. Priority Fast-Track delivery is also available.",
    action: { label: "Estimate Your Timeline", to: "/pricing" },
  },
  {
    keywords: ["process", "work", "step", "how", "deliverable", "workflow"],
    reply:
      "We follow 4 clear stages: (1) Discovery (scope doc & roadmap), (2) Design (wireframes & Figma prototype), (3) Development (clean code, staging preview & QA), and (4) Launch & Support (deployment, SEO setup & full handover).",
    action: { label: "See Process Details", to: "/services" },
  },
  {
    keywords: ["source", "code", "owner", "ownership", "nda", "confidential", "ip"],
    reply:
      "Yes! Upon completion you receive 100% ownership of your custom source code, Figma design files, and project assets. We also sign NDAs before kickoff whenever required.",
    action: { label: "Read All FAQs", to: "/faq" },
  },
  {
    keywords: ["location", "where", "coimbatore", "address", "india", "hours", "timing", "company", "about", "crafterz"],
    reply:
      "Crafterz Prime Tech is a digital product & engineering studio based in Coimbatore, Tamil Nadu (641 001), with 10+ projects delivered, 10+ happy clients, and 99% client satisfaction. Working hours: Mon–Sat, 9:30 AM – 7:00 PM IST.",
    action: { label: "About Our Studio", to: "/about" },
  },
  {
    keywords: ["review", "reviews", "testimonial", "testimonials", "rating", "feedback", "client"],
    reply:
      "We maintain a 4.9–5.0★ rating across 9+ verified client reviews spanning Website & Development, Mobile Apps, UI/UX, AI/ML, Cybersecurity, Digital Marketing, Video Editing, and IT Support.",
    action: { label: "Read Client Reviews", to: "/reviews" },
  },
  {
    keywords: ["contact", "phone", "call", "email", "whatsapp", "reach", "start", "book"],
    reply:
      "You can reach us directly at crafterzprimetech@gmail.com or +91 6380240413 (Call / WhatsApp), or submit the 1-minute Project Enquiry form with your preferred callback time slot!",
    action: { label: "Start a Project", to: "/enquiry" },
  },
];

function matchesKeyword(query: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = keyword.length <= 3 ? `\\b${escaped}\\b` : `\\b${escaped}`;
  return new RegExp(pattern, "i").test(query);
}

export function getCptReply(input: string): {
  text: string;
  action?: { label: string; to: string };
} {
  const q = input.trim().toLowerCase();
  if (!q) {
    return {
      text: "Ask me anything about Crafterz Prime Tech—our services, tech stack, timelines, pricing, or how to start a project.",
    };
  }

  for (const rule of KNOWLEDGE_BASE) {
    if (rule.keywords.some((kw) => matchesKeyword(q, kw))) {
      return { text: rule.reply, action: rule.action };
    }
  }

  return {
    text: "Great question! Our team handles Website & App Development, UI/UX, AI/ML, Backend & Databases, Cybersecurity, Digital Marketing, Video Editing, and IT Support. Share a few details on our Enquiry page or message us on WhatsApp (+91 6380240413) and we'll give you an exact answer within 24 hours.",
    action: { label: "Submit Enquiry", to: "/enquiry" },
  };
}
