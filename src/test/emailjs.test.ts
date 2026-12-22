import { describe, it, expect, vi, beforeEach } from "vitest";
import emailjs from "@emailjs/browser";

vi.mock("@emailjs/browser", () => ({
  default: {
    send: vi.fn().mockResolvedValue({ status: 200, text: "OK" }),
  },
}));

describe("emailjs helper", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("reports unconfigured when placeholder keys are set", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "your_service_id");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "your_template_id");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "your_public_key");

    const { isEmailJSConfigured, sendContactEmail } = await import("@/lib/emailjs");
    expect(isEmailJSConfigured()).toBe(false);

    await expect(
      sendContactEmail({
        name: "Test User",
        email: "test@example.com",
        subject: "Hello",
        message: "Test message",
      })
    ).rejects.toThrow("EmailJS is not configured yet");
  });

  it("sends email via emailjs.send when configured", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_abc");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_xyz");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "pub_123");

    const { isEmailJSConfigured, sendContactEmail } = await import("@/lib/emailjs");
    expect(isEmailJSConfigured()).toBe(true);

    await sendContactEmail({
      name: "Harish",
      email: "client@example.com",
      phone: "+91 6380240413",
      subject: "New Project",
      message: "Let's build a web app.",
      service_interested: "Web Development",
    });

    expect(emailjs.send).toHaveBeenCalledWith(
      "service_abc",
      "template_xyz",
      expect.objectContaining({
        from_name: "Harish",
        from_email: "client@example.com",
        reply_to: "client@example.com",
        subject: "New Project",
        message: "Let's build a web app.",
        service_interested: "Web Development",
        to_email: "crafterzprimetech@gmail.com",
      }),
      { publicKey: "pub_123" }
    );
  });
});
