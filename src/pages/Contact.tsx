import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { SEO } from "@/components/SEO";
import { m } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import {
  GmailIcon,
  PhoneAppIcon,
  WhatsAppAppIcon,
  LocationMapIcon,
  WorkingHoursIcon,
} from "@/components/ContactChannelIcons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { sendContactEmail } from "@/lib/emailjs";
import { recordLocalEnquiry } from "@/lib/siteContentService";
import { toast } from "sonner";

const callSlots = [
  "Anytime / Email & WhatsApp",
  "Morning (10 AM – 12 PM IST)",
  "Afternoon (2 PM – 4 PM IST)",
  "Evening (5 PM – 7 PM IST)",
];

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [callSlot, setCallSlot] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: searchParams.get("subject") || "",
    message: "",
  });

  useEffect(() => {
    const subjectParam = searchParams.get("subject");
    if (subjectParam) {
      setForm((prev) => ({ ...prev, subject: subjectParam }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);

    const enrichedMessage = callSlot
      ? `${form.message}\n\nPreferred Call Time: ${callSlot}`
      : form.message;

    try {
      await sendContactEmail({
        ...form,
        message: enrichedMessage,
        service_interested: "General Inquiry",
      });

      recordLocalEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        company: null,
        subject: form.subject,
        message: enrichedMessage,
        service_interested: "General Inquiry",
      });

      try {
        await supabase.from("enquiries").insert([
          {
            ...form,
            message: enrichedMessage,
            service_interested: "General Inquiry",
          },
        ]);
      } catch {
        // Ignore non-critical backup error
      }

      toast.success("Message sent successfully! We'll get back to you soon.");
      setCallSlot("");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setSent(true);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Contact Us"
          description="Get in touch with Crafterz Prime Tech in Coimbatore, India. Reach us via email, phone, or our contact form for web, mobile, cloud, and AI solutions."
          path="/contact"
          keywords="contact Crafterz Prime Tech, Coimbatore software company, web development inquiry"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Crafterz Prime Tech",
            description: "Direct contact channels and inquiry form for Crafterz Prime Tech.",
          }}
        />
        <section className="relative min-h-[calc(100svh-4rem)] flex items-center py-12 md:py-16 bg-black text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <m.p
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-3"
              >
                Contact Us
              </m.p>
              <m.h1
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-4xl sm:text-6xl md:text-7xl font-display font-semibold text-white tracking-tight mb-4"
              >
                Get in Touch.
              </m.h1>
              <m.p
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-[#86868b] text-base md:text-xl leading-relaxed mb-6"
              >
                Have a question or want to build something remarkable together? We'd love to hear from you.
              </m.p>
              <AvailabilityBadge />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-white text-[#1d1d1f] overflow-x-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
              <m.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="min-w-0"
              >
                <span className="text-[#6e6e73] font-semibold text-xs uppercase tracking-widest">
                  Direct Channels
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1d1d1f] mt-2 mb-4">
                  Contact Information
                </h2>
                <p className="text-[#6e6e73] mb-8 leading-relaxed">
                  Reach out through the form or connect directly via email or phone. Our team typically responds within 24 hours.
                </p>

                <div className="space-y-4">
                  <m.a
                    href="mailto:crafterzprimetech@gmail.com"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] hover:border-black/25 transition-colors group"
                  >
                    <GmailIcon className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[#1d1d1f]">Email</h3>
                      <p className="text-sm sm:text-base text-[#6e6e73] group-hover:text-[#1d1d1f] transition-colors break-all sm:break-normal">
                        crafterzprimetech@gmail.com
                      </p>
                    </div>
                  </m.a>

                  <m.a
                    href="tel:+916380240413"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] hover:border-black/25 transition-colors group"
                  >
                    <PhoneAppIcon className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[#1d1d1f]">Phone</h3>
                      <p className="text-sm sm:text-base text-[#6e6e73] group-hover:text-[#1d1d1f] transition-colors">
                        +91 6380240413
                      </p>
                    </div>
                  </m.a>

                  <m.a
                    href="https://wa.me/916380240413?text=Hi%20Crafterz%20Prime%20Tech%2C%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] hover:border-black/25 transition-colors group"
                  >
                    <WhatsAppAppIcon className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[#1d1d1f]">WhatsApp</h3>
                      <p className="text-sm sm:text-base text-[#6e6e73] group-hover:text-[#1d1d1f] transition-colors">
                        Chat instantly with our team (+91 6380240413)
                      </p>
                    </div>
                  </m.a>

                  <m.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06]"
                  >
                    <LocationMapIcon className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[#1d1d1f]">Location</h3>
                      <p className="text-sm sm:text-base text-[#6e6e73]">
                        Coimbatore, Tamil Nadu - 641 001
                      </p>
                    </div>
                  </m.div>

                  <m.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06]"
                  >
                    <WorkingHoursIcon className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[#1d1d1f]">Working Hours</h3>
                      <p className="text-sm sm:text-base text-[#6e6e73]">
                        Mon - Sat: 9:30 AM - 7:00 PM IST
                      </p>
                    </div>
                  </m.div>
                </div>
              </m.div>

              <m.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="min-w-0 p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#f5f5f7] border border-black/[0.08] shadow-sm space-y-4"
              >
                <div>
                  <h2 className="text-2xl font-display font-bold text-[#1d1d1f]">
                    Send a Message
                  </h2>
                  <p className="text-sm text-[#6e6e73] mt-1">
                    Fill out the details below and it will be delivered straight to our inbox.
                  </p>
                </div>

                {sent && (
                  <m.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-black/15 text-[#1d1d1f] text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#1d1d1f] flex-shrink-0" />
                    <span>
                      Thanks for reaching out! Your message has been sent to our team.
                    </span>
                  </m.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Your Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="bg-white border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                  />
                  <Input
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="bg-white border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Phone (optional)"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="bg-white border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                  />
                  <Select value={callSlot} onValueChange={setCallSlot}>
                    <SelectTrigger
                      aria-label="Preferred Call Time"
                      className="bg-white border-black/10 text-[#1d1d1f]"
                    >
                      <SelectValue placeholder="Preferred Call Slot (Optional)" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-[#1d1d1f] border-black/10">
                      {callSlots.map((slot) => (
                        <SelectItem key={slot} value={slot} className="focus:bg-[#f5f5f7] focus:text-[#1d1d1f]">
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Input
                  placeholder="Subject *"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                  className="bg-white border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                />
                <Textarea
                  placeholder="Tell us about your project or inquiry *"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  className="bg-white border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                />
                <m.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#1d1d1f] text-white hover:bg-black font-semibold h-12 rounded-full"
                    disabled={loading}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </m.div>
              </m.form>
            </div>
          </div>
        </section>
      </MotionProvider>
    </Layout>
  );
};

export default Contact;
