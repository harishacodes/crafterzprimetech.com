import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  clearLocalUserSession,
  loginUser,
  readLocalUserSession,
  registerUser,
} from "@/lib/authService";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      signUp: vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
      signInWithPassword: vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
  },
}));

describe("authService end-to-end authentication flow", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("registers a new user, hashes password, and persists student session", async () => {
    const res = await registerUser({
      fullName: "Arjun Kumar",
      email: "arjun@example.com",
      password: "Password123",
    });

    expect(res.user.email).toBe("arjun@example.com");
    expect(res.user.role).toBe("student");
    expect(res.session?.accessToken).toBeTruthy();

    // Password is never stored in plaintext
    const storedRaw = localStorage.getItem("crafterz_registered_users_v1") || "";
    expect(storedRaw).not.toContain("Password123");

    // Session persists across reads/refresh
    const persisted = readLocalUserSession();
    expect(persisted?.user.email).toBe("arjun@example.com");
    expect(persisted?.user.role).toBe("student");
  });

  it("rejects duplicate email registration", async () => {
    await registerUser({
      fullName: "Arjun Kumar",
      email: "arjun@example.com",
      password: "Password123",
    });

    await expect(
      registerUser({
        fullName: "Another User",
        email: "ARJUN@example.com",
        password: "Password123",
      })
    ).rejects.toThrow(/already registered/i);
  });

  it("validates missing fields, invalid email, and weak password", async () => {
    await expect(
      registerUser({ fullName: "", email: "a@b.com", password: "Password1" })
    ).rejects.toThrow(/fill in/i);

    await expect(
      registerUser({
        fullName: "Test",
        email: "not-an-email",
        password: "Password1",
      })
    ).rejects.toThrow(/valid email/i);

    await expect(
      registerUser({
        fullName: "Test",
        email: "test@example.com",
        password: "short",
      })
    ).rejects.toThrow(/at least 6/i);

    await expect(
      registerUser({
        fullName: "Test",
        email: "test@example.com",
        password: "onlyletters",
      })
    ).rejects.toThrow(/weak password/i);
  });

  it("logs in existing user, rejects wrong password, and clears session on logout", async () => {
    await registerUser({
      fullName: "Priya",
      email: "priya@example.com",
      password: "Secret99",
    });

    clearLocalUserSession();
    expect(readLocalUserSession()).toBeNull();

    await expect(
      loginUser({ email: "priya@example.com", password: "WrongPassword1" })
    ).rejects.toThrow(/incorrect email or password/i);

    const loggedIn = await loginUser({
      email: "priya@example.com",
      password: "Secret99",
    });
    expect(loggedIn.user.email).toBe("priya@example.com");
    expect(readLocalUserSession()?.user.email).toBe("priya@example.com");

    clearLocalUserSession();
    expect(readLocalUserSession()).toBeNull();
  });

  it("enforces student role even if localStorage session is tampered with", async () => {
    await registerUser({
      fullName: "Student",
      email: "student@example.com",
      password: "Password1",
    });

    const raw = JSON.parse(
      localStorage.getItem("crafterz_user_session_v1") || "{}"
    );
    raw.user.role = "admin";
    localStorage.setItem("crafterz_user_session_v1", JSON.stringify(raw));

    const session = readLocalUserSession();
    expect(session?.user.role).toBe("student");
  });
});
