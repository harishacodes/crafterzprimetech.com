import { Layout } from "@/components/layout/Layout";
import { MotionProvider } from "@/components/MotionProvider";
import { SEO } from "@/components/SEO";
import { m } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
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

const services = [
  "Website & Development",
  "Mobile App Development",
  "UI/UX & Creative Design",
  "AI & Machine Learning",
  "Backend & Database Development",
  "Cybersecurity",
  "Digital Marketing",
  "Video Editing & Creative Media",
  "IT & Digital Support",
  "Other",
];

const callSlots = [
  "Anytime / Email & WhatsApp",
  "Morning (10 AM – 12 PM IST)",
  "Afternoon (2 PM – 4 PM IST)",
  "Evening (5 PM – 7 PM IST)",
];

const Enquiry = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [callSlot, setCallSlot] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: searchParams.get("subject") || "",
    message: "",
    service_interested: searchParams.get("service") || "",
  });

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const subjectParam = searchParams.get("subject");
    setForm((prev) => ({
      ...prev,
      ...(serviceParam && services.includes(serviceParam)
        ? { service_interested: serviceParam }
        : {}),
      ...(subjectParam ? { subject: subjectParam } : {}),
    }));
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.service_interested) {
      toast.error("Please select a service you are interested in.");
      return;
    }

    setLoading(true);
    setSent(false);

    const enrichedMessage = callSlot
      ? `${form.message}\n\nPreferred Call Time: ${callSlot}`
      : form.message;

    try {
      await sendContactEmail({ ...form, message: enrichedMessage });

      recordLocalEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        company: form.company || null,
        subject: form.subject,
        message: enrichedMessage,
        service_interested: form.service_interested || "Other",
      });

      try {
        await supabase.from("enquiries").insert([{ ...form, message: enrichedMessage }]);
      } catch {
        // Ignore non-critical backup error
      }

      toast.success("Enquiry submitted! We'll be in touch soon.");
      setCallSlot("");
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
        service_interested: "",
      });
      setSent(true);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to submit enquiry. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <MotionProvider>
        <SEO
          title="Start Your Project — Enquiry"
          description="Tell Crafterz Prime Tech about your web, mobile, cloud, UI/UX, or AI project requirements and receive a tailored consultation."
          path="/enquiry"
          keywords="project enquiry, start a software project, request web development quote"
        />
        <section className="bg-black text-white min-h-[calc(100svh-4rem)] flex flex-col justify-center py-4 sm:py-10">
          <div className="container mx-auto px-4">
            {/* Compact Header so header + form fit in a single mobile view */}
            <div className="max-w-2xl mx-auto text-center mb-4 sm:mb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86868b] mb-1 sm:mb-2">
                Start Your Project
              </p>
              <h1 className="text-2xl sm:text-5xl font-display font-semibold text-white tracking-tight mb-1.5 sm:mb-3">
                Project Enquiry.
              </h1>
              <p className="text-[#86868b] text-xs sm:text-base leading-snug">
                Share your requirements and get a tailored response within 24 hours.
              </p>
            </div>

            {/* High-Contrast Apple White Form Card */}
            <m.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl mx-auto p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white text-[#1d1d1f] border border-black/10 shadow-2xl space-y-2.5 sm:space-y-4"
            >
              {sent && (
                <m.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#f5f5f7] border border-black/15 text-[#1d1d1f] text-xs sm:text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1d1d1f] flex-shrink-0" />
                  <span>
                    Enquiry received! Our team has received your email and will respond shortly.
                  </span>
                </m.div>
              )}

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <Input
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="h-9 sm:h-11 text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                />
                <Input
                  type="email"
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="h-9 sm:h-11 text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <Input
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="h-9 sm:h-11 text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                />
                <Input
                  placeholder="Company Name"
                  aria-label="Company Name"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="h-9 sm:h-11 text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <Select
                  value={form.service_interested}
                  onValueChange={(value) => setForm({ ...form, service_interested: value })}
                >
                  <SelectTrigger
                    aria-label="Service Interested In"
                    className="h-9 sm:h-11 text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] min-w-0 truncate"
                  >
                    <SelectValue placeholder="Select Service *" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-[#1d1d1f] border-black/10">
                    {services.map((s) => (
                      <SelectItem key={s} value={s} className="focus:bg-[#f5f5f7] focus:text-[#1d1d1f]">
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={callSlot} onValueChange={setCallSlot}>
                  <SelectTrigger
                    aria-label="Preferred Call Time"
                    className="h-9 sm:h-11 text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] min-w-0 truncate"
                  >
                    <SelectValue placeholder="Call Slot (Optional)" />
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
                placeholder="Project Subject *"
                aria-label="Project Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
                className="h-9 sm:h-11 text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
              />

              <Textarea
                placeholder="Describe your project requirements *"
                aria-label="Project requirements"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="min-h-[72px] sm:min-h-[110px] text-xs sm:text-sm bg-[#f5f5f7] border-black/10 text-[#1d1d1f] placeholder:text-[#6e6e73]"
              />

              <m.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#1d1d1f] text-white hover:bg-black font-semibold h-10 sm:h-12 text-xs sm:text-sm rounded-full"
                  disabled={loading}
                >
                  <Send className="w-4 h-4 mr-2" />
                  {loading ? "Submitting..." : "Submit Enquiry"}
                </Button>
              </m.div>
            </m.form>
          </div>
        </section>
      </MotionProvider>
    </Layout>
  );
};

export default Enquiry;
