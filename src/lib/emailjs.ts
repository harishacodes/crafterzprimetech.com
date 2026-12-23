import emailjs from "@emailjs/browser";

export interface ContactEmailPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  service_interested?: string;
}

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || "service_n3j1dur";
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || "template_hijtaro";
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || "F9zRcWZ9GEULz2jDS";

const PLACEHOLDER_PREFIX = "your_";

export function isEmailJSConfigured(): boolean {
  return (
    Boolean(EMAILJS_SERVICE_ID) &&
    Boolean(EMAILJS_TEMPLATE_ID) &&
    Boolean(EMAILJS_PUBLIC_KEY) &&
    !EMAILJS_SERVICE_ID.startsWith(PLACEHOLDER_PREFIX) &&
    !EMAILJS_TEMPLATE_ID.startsWith(PLACEHOLDER_PREFIX) &&
    !EMAILJS_PUBLIC_KEY.startsWith(PLACEHOLDER_PREFIX)
  );
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  if (!isEmailJSConfigured()) {
    throw new Error(
      "EmailJS is not configured yet. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env."
    );
  }

  const templateParams = {
    from_name: payload.name,
    name: payload.name,
    from_email: payload.email,
    email: payload.email,
    reply_to: payload.email,
    phone: payload.phone || "Not provided",
    company: payload.company || "Not provided",
    service_interested: payload.service_interested || "General Inquiry",
    subject: payload.subject,
    message: payload.message,
    to_email: "crafterzprimetech@gmail.com",
  };

  await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
    publicKey: EMAILJS_PUBLIC_KEY,
  });
}
