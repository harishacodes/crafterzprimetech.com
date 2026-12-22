import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import {
  clearLocalUserSession,
  readLocalUserSession,
  type LocalUserSession,
} from "@/lib/authService";

export interface UserProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  company: string | null;
  role?: string;
}

export interface AdminSession {
  username: string;
  loggedInAt: string;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  localSession: LocalUserSession | null;
  profile: UserProfile | null;
  adminSession: AdminSession | null;
  isAdmin: boolean;
  loading: boolean;
  adminSignIn: (username: string, password: string) => Promise<void>;
  refreshAuth: () => void;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ADMIN_SESSION_KEY = "crafterz_admin_session_v1";

const configuredAdminEmails = (import.meta.env.VITE_ADMIN_EMAIL || "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

const ADMIN_USERNAME = (import.meta.env.VITE_ADMIN_USERNAME || "").trim();
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "";

function readAdminSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminSession>;
    if (parsed.username) {
      return {
        username: parsed.username,
        loggedInAt: parsed.loggedInAt || new Date().toISOString(),
      };
    }
  } catch {
    // Ignore malformed storage
  }
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [supabaseUser, setSupabaseUser] = useState<User | null>(null);
  const [localSession, setLocalSession] = useState<LocalUserSession | null>(() =>
    readLocalUserSession()
  );
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [adminSession, setAdminSession] = useState<AdminSession | null>(() =>
    readAdminSession()
  );
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      const local = readLocalUserSession();
      if (local) {
        setProfile({
          id: local.user.id,
          user_id: local.user.id,
          full_name: local.user.fullName,
          avatar_url: null,
          phone: null,
          company: null,
          role: "student",
        });
      } else {
        setProfile(null);
      }
      return;
    }

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", currentUser.id)
        .maybeSingle();

      if (!error && data) {
        setProfile(data as UserProfile);
      } else {
        setProfile({
          id: currentUser.id,
          user_id: currentUser.id,
          full_name:
            (currentUser.user_metadata?.full_name as string | undefined) || null,
          avatar_url: null,
          phone: null,
          company: null,
          role: "student",
        });
      }
    } catch {
      setProfile(null);
    }
  }, []);

  const refreshAuth = useCallback(() => {
    const local = readLocalUserSession();
    setLocalSession(local);
    if (local && !supabaseUser) {
      setProfile({
        id: local.user.id,
        user_id: local.user.id,
        full_name: local.user.fullName,
        avatar_url: null,
        phone: null,
        company: null,
        role: "student",
      });
    }
  }, [supabaseUser]);

  useEffect(() => {
    let mounted = true;

    supabase.auth
      .getSession()
      .then(async ({ data }) => {
        if (!mounted) return;
        setSession(data.session);
        setSupabaseUser(data.session?.user ?? null);
        await fetchProfile(data.session?.user ?? null);
        if (mounted) setLoading(false);
      })
      .catch(() => {
        if (mounted) {
          refreshAuth();
          setLoading(false);
        }
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);
      setSupabaseUser(nextSession?.user ?? null);
      await fetchProfile(nextSession?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchProfile, refreshAuth]);

  const adminSignIn = useCallback(async (username: string, password: string) => {
    const cleanUsername = username.trim();
    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
      throw new Error("Admin authentication is not configured in environment variables.");
    }
    if (!cleanUsername || !password) {
      throw new Error("Please enter both admin username and password.");
    }
    if (
      cleanUsername.toLowerCase() !== ADMIN_USERNAME.toLowerCase() ||
      password !== ADMIN_PASSWORD
    ) {
      throw new Error("Invalid admin username or password.");
    }

    const nextAdmin: AdminSession = {
      username: ADMIN_USERNAME,
      loggedInAt: new Date().toISOString(),
    };
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(nextAdmin));
    setAdminSession(nextAdmin);
  }, []);

  // Expose unified User object for either Supabase session or local registered user session
  const user = useMemo<User | null>(() => {
    if (supabaseUser) return supabaseUser;
    if (!localSession) return null;
    return {
      id: localSession.user.id,
      email: localSession.user.email,
      user_metadata: { full_name: localSession.user.fullName },
      app_metadata: { role: "student", provider: "local" },
      aud: "authenticated",
      created_at: localSession.user.createdAt,
    } as unknown as User;
  }, [supabaseUser, localSession]);

  const isAdmin = useMemo(() => {
    if (adminSession) return true;
    if (!supabaseUser) return false;
    if (profile?.role === "admin") return true;
    const email = supabaseUser.email?.toLowerCase() || "";
    return configuredAdminEmails.includes(email);
  }, [adminSession, supabaseUser, profile]);

  const signOut = useCallback(async () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    clearLocalUserSession();
    setAdminSession(null);
    setLocalSession(null);
    setProfile(null);
    setSupabaseUser(null);
    setSession(null);
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore network errors on remote signOut when offline
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    await fetchProfile(supabaseUser);
  }, [fetchProfile, supabaseUser]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      localSession,
      profile,
      adminSession,
      isAdmin,
      loading,
      adminSignIn,
      refreshAuth,
      signOut,
      refreshProfile,
    }),
    [
      user,
      session,
      localSession,
      profile,
      adminSession,
      isAdmin,
      loading,
      adminSignIn,
      refreshAuth,
      signOut,
      refreshProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
