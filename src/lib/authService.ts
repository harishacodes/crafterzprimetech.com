import { supabase } from "@/integrations/supabase/client";

export type UserRole = "student" | "admin";

export interface AuthUserRecord {
  id: string;
  email: string;
  fullName: string;
  role: "student";
  createdAt: string;
}

export interface LocalUserSession {
  accessToken: string;
  expiresAt: number;
  user: AuthUserRecord;
}

interface StoredLocalUser extends AuthUserRecord {
  passwordHash: string;
}

export interface RegisterResult {
  user: AuthUserRecord;
  session: LocalUserSession | null;
  requiresEmailConfirmation: boolean;
  provider: "supabase" | "local";
}

export interface LoginResult {
  user: AuthUserRecord;
  session: LocalUserSession | null;
  provider: "supabase" | "local";
}

const LOCAL_USERS_KEY = "crafterz_registered_users_v1";
const LOCAL_USER_SESSION_KEY = "crafterz_user_session_v1";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function generateSalt(length = 16): Uint8Array {
  const arr = new Uint8Array(length);
  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < length; i++) {
      arr[i] = Math.floor(Math.random() * 256);
    }
  }
  return arr;
}

function generateId(): string {
  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
  return `usr-${Date.now()}-${toHex(generateSalt(6))}`;
}

export async function hashPassword(password: string): Promise<string> {
  const iterations = 100000;
  const salt = generateSalt(16);
  const saltHex = toHex(salt);

  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.subtle) {
    const encoder = new TextEncoder();
    const keyMaterial = await globalThis.crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      { name: "PBKDF2" },
      false,
      ["deriveBits"]
    );
    const derivedBits = await globalThis.crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: salt as BufferSource,
        iterations,
        hash: "SHA-256",
      },
      keyMaterial,
      256
    );
    const hashHex = toHex(new Uint8Array(derivedBits));
    return `pbkdf2_sha256$${iterations}$${saltHex}$${hashHex}`;
  }

  // Fallback key-stretching when SubtleCrypto is unavailable (e.g. non-HTTPS LAN)
  let acc = `${saltHex}:${password}`;
  for (let round = 0; round < 1000; round++) {
    let h1 = 0x811c9dc5;
    for (let i = 0; i < acc.length; i++) {
      h1 ^= acc.charCodeAt(i);
      h1 = Math.imul(h1, 0x01000193);
    }
    acc = `${(h1 >>> 0).toString(16)}${saltHex}`;
  }
  return `fnv1a_1000$1000$${saltHex}$${acc}`;
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split("$");
  if (parts.length !== 4) return false;
  const [scheme, iterStr, saltHex, expectedHex] = parts;
  const iterations = Number(iterStr);

  if (
    scheme === "pbkdf2_sha256" &&
    typeof globalThis.crypto !== "undefined" &&
    globalThis.crypto.subtle
  ) {
    const salt = fromHex(saltHex);
    const encoder = new TextEncoder();
    const keyMaterial = await globalThis.crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      { name: "PBKDF2" },
      false,
      ["deriveBits"]
    );
    const derivedBits = await globalThis.crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: salt as BufferSource,
        iterations,
        hash: "SHA-256",
      },
      keyMaterial,
      256
    );
    const actualHex = toHex(new Uint8Array(derivedBits));
    return actualHex === expectedHex;
  }

  if (scheme === "fnv1a_1000") {
    let acc = `${saltHex}:${password}`;
    for (let round = 0; round < 1000; round++) {
      let h1 = 0x811c9dc5;
      for (let i = 0; i < acc.length; i++) {
        h1 ^= acc.charCodeAt(i);
        h1 = Math.imul(h1, 0x01000193);
      }
      acc = `${(h1 >>> 0).toString(16)}${saltHex}`;
    }
    return acc === expectedHex;
  }

  return false;
}

function readLocalUsers(): StoredLocalUser[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredLocalUser[]) : [];
  } catch {
    return [];
  }
}

function writeLocalUsers(users: StoredLocalUser[]): void {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

export function readLocalUserSession(): LocalUserSession | null {
  try {
    const raw = localStorage.getItem(LOCAL_USER_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocalUserSession>;
    if (!parsed.user || !parsed.accessToken || !parsed.expiresAt) return null;
    if (Date.now() > parsed.expiresAt) {
      localStorage.removeItem(LOCAL_USER_SESSION_KEY);
      return null;
    }
    return {
      accessToken: parsed.accessToken,
      expiresAt: parsed.expiresAt,
      user: {
        ...parsed.user,
        // Strictly lock user role to student on local user sessions
        role: "student",
      },
    };
  } catch {
    return null;
  }
}

function saveLocalUserSession(user: AuthUserRecord): LocalUserSession {
  const session: LocalUserSession = {
    accessToken: `cpt_${toHex(generateSalt(24))}`,
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
    user: {
      ...user,
      role: "student",
    },
  };
  localStorage.setItem(LOCAL_USER_SESSION_KEY, JSON.stringify(session));
  return session;
}

export function clearLocalUserSession(): void {
  localStorage.removeItem(LOCAL_USER_SESSION_KEY);
}

function isNetworkFailure(err: unknown): boolean {
  if (!err) return false;
  const msg = (
    err instanceof Error
      ? err.message
      : typeof err === "object" && "message" in err
      ? String((err as { message: unknown }).message)
      : String(err)
  ).toLowerCase();

  return (
    msg.includes("failed to fetch") ||
    msg.includes("networkerror") ||
    msg.includes("network request failed") ||
    msg.includes("fetch") ||
    msg.includes("enotfound") ||
    msg.includes("name_not_resolved")
  );
}

export function mapAuthErrorMessage(rawMessage: string): string {
  const msg = rawMessage.toLowerCase();
  if (
    msg.includes("already registered") ||
    msg.includes("already exists") ||
    msg.includes("duplicate")
  ) {
    return "An account with this email is already registered. Please sign in instead.";
  }
  if (msg.includes("invalid login credentials")) {
    return "Incorrect email or password. Please try again.";
  }
  if (msg.includes("email not confirmed")) {
    return "Please confirm your email address from your inbox before logging in.";
  }
  if (msg.includes("invalid format") || msg.includes("invalid email")) {
    return "Please enter a valid email address.";
  }
  if (msg.includes("password") && (msg.includes("least") || msg.includes("weak"))) {
    return "Password is too weak. Use at least 6 characters with letters and numbers.";
  }
  if (isNetworkFailure(rawMessage)) {
    return "Unable to reach the authentication server. Please check your connection and try again.";
  }
  return rawMessage || "Authentication failed. Please try again.";
}

export function validateRegistrationInput(params: {
  fullName: string;
  email: string;
  password: string;
}): { fullName: string; email: string; password: string } {
  const fullName = params.fullName.trim();
  const email = params.email.trim().toLowerCase();
  const password = params.password;

  if (!fullName || !email || !password) {
    throw new Error("Please fill in your full name, email, and password.");
  }
  if (fullName.length < 2) {
    throw new Error("Full name must be at least 2 characters.");
  }
  if (!EMAIL_REGEX.test(email)) {
    throw new Error("Please enter a valid email address.");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    throw new Error(
      "Weak password: include at least one letter and one number."
    );
  }

  return { fullName, email, password };
}

export function validateLoginInput(params: {
  email: string;
  password: string;
}): { email: string; password: string } {
  const email = params.email.trim().toLowerCase();
  const password = params.password;

  if (!email || !password) {
    throw new Error("Please enter both your email and password.");
  }
  if (!EMAIL_REGEX.test(email)) {
    throw new Error("Please enter a valid email address.");
  }

  return { email, password };
}

export async function registerUser(params: {
  fullName: string;
  email: string;
  password: string;
}): Promise<RegisterResult> {
  const { fullName, email, password } = validateRegistrationInput(params);

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo:
          typeof window !== "undefined" ? window.location.origin : undefined,
      },
    });

    if (error) {
      if (!isNetworkFailure(error)) {
        throw new Error(mapAuthErrorMessage(error.message));
      }
      // Fall through to local secure auth engine when Supabase host is unreachable
    } else if (data.user) {
      // Supabase returns empty identities when email already exists and confirmation is enabled
      if (
        Array.isArray(data.user.identities) &&
        data.user.identities.length === 0
      ) {
        throw new Error(
          "An account with this email is already registered. Please sign in instead."
        );
      }

      const record: AuthUserRecord = {
        id: data.user.id,
        email,
        fullName,
        role: "student",
        createdAt: data.user.created_at || new Date().toISOString(),
      };

      return {
        user: record,
        session: null,
        requiresEmailConfirmation: !data.session,
        provider: "supabase",
      };
    }
  } catch (err) {
    if (!isNetworkFailure(err)) {
      throw err instanceof Error
        ? err
        : new Error(mapAuthErrorMessage(String(err)));
    }
  }

  // Local WebCrypto PBKDF2-SHA256 User Store (used when Supabase backend is unreachable)
  const existingUsers = readLocalUsers();
  if (existingUsers.some((u) => u.email.toLowerCase() === email)) {
    throw new Error(
      "An account with this email is already registered. Please sign in instead."
    );
  }

  const passwordHash = await hashPassword(password);
  const newUser: StoredLocalUser = {
    id: generateId(),
    email,
    fullName,
    role: "student",
    createdAt: new Date().toISOString(),
    passwordHash,
  };

  writeLocalUsers([newUser, ...existingUsers]);

  const publicUser: AuthUserRecord = {
    id: newUser.id,
    email: newUser.email,
    fullName: newUser.fullName,
    role: "student",
    createdAt: newUser.createdAt,
  };

  const localSession = saveLocalUserSession(publicUser);

  return {
    user: publicUser,
    session: localSession,
    requiresEmailConfirmation: false,
    provider: "local",
  };
}

export async function loginUser(params: {
  email: string;
  password: string;
}): Promise<LoginResult> {
  const { email, password } = validateLoginInput(params);

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (!isNetworkFailure(error)) {
        throw new Error(mapAuthErrorMessage(error.message));
      }
      // Fall through to local auth store if Supabase backend is unreachable
    } else if (data.user) {
      const record: AuthUserRecord = {
        id: data.user.id,
        email: data.user.email || email,
        fullName:
          (data.user.user_metadata?.full_name as string | undefined) ||
          email.split("@")[0],
        role: "student",
        createdAt: data.user.created_at || new Date().toISOString(),
      };

      return {
        user: record,
        session: null,
        provider: "supabase",
      };
    }
  } catch (err) {
    if (!isNetworkFailure(err)) {
      throw err instanceof Error
        ? err
        : new Error(mapAuthErrorMessage(String(err)));
    }
  }

  const existingUsers = readLocalUsers();
  const matched = existingUsers.find((u) => u.email.toLowerCase() === email);
  if (!matched) {
    throw new Error("No account found with this email. Please sign up first.");
  }

  const valid = await verifyPassword(password, matched.passwordHash);
  if (!valid) {
    throw new Error("Incorrect email or password. Please try again.");
  }

  const publicUser: AuthUserRecord = {
    id: matched.id,
    email: matched.email,
    fullName: matched.fullName,
    role: "student",
    createdAt: matched.createdAt,
  };

  const session = saveLocalUserSession(publicUser);

  return {
    user: publicUser,
    session,
    provider: "local",
  };
}
