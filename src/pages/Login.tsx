import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginUser } from "@/lib/authService";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import logoImg from "@/assets/growth-logo.png";

type LoginMode = "student" | "admin";

const Login = () => {
  const [mode, setMode] = useState<LoginMode>("student");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const { adminSignIn, refreshAuth } = useAuth();

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      await loginUser({ email, password });
      refreshAuth();
      toast.success("Welcome back!");
      navigate("/courses");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Login failed. Please check your credentials.";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);
    try {
      await adminSignIn(username, password);
      toast.success("Admin logged in successfully!");
      navigate("/admin/courses");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Invalid admin credentials.";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 rounded-2xl bg-[#0b1120] border border-white/[0.1] shadow-lg"
      >
        <Link to="/" className="flex items-center justify-center mb-6">
          <img
            src={logoImg}
            alt="Crafterz Prime Tech"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Separate Student / Admin Login Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-black/70 border border-white/[0.08] mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("student");
              setPassword("");
              setErrorMessage(null);
            }}
            className={`py-2 rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
              mode === "student"
                ? "bg-accent text-white shadow-sm"
                : "text-[#86868b] hover:text-white"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Student Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("admin");
              setPassword("");
              setErrorMessage(null);
            }}
            className={`py-2 rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
              mode === "admin"
                ? "bg-white text-black shadow-sm"
                : "text-[#86868b] hover:text-white"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin Login
          </button>
        </div>

        <h1 className="text-2xl font-display font-bold text-white text-center mb-2">
          {mode === "admin" ? "Admin Portal" : "Welcome Back"}
        </h1>
        <p className="text-[#86868b] text-center mb-6 text-sm">
          {mode === "admin"
            ? "Sign in with your administrator credentials"
            : "Sign in to access courses & certificates"}
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-lg bg-destructive/15 border border-destructive/40 text-red-300 text-xs"
          >
            {errorMessage}
          </div>
        )}

        {mode === "student" ? (
          <form onSubmit={handleStudentLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" />
              <Input
                type="email"
                placeholder="Student Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 bg-black/70 border-white/[0.12] text-white"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 bg-black/70 border-white/[0.12] text-white"
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#86868b] hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            <Button
              type="submit"
              className="w-full bg-accent text-white hover:bg-accent/90 rounded-full font-medium h-11"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In as Student"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" />
              <Input
                type="text"
                placeholder="Admin Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 bg-black/70 border-white/[0.12] text-white"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Admin Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 bg-black/70 border-white/[0.12] text-white"
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#86868b] hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            <Button
              type="submit"
              className="w-full bg-white text-black hover:bg-white/90 rounded-full font-semibold h-11"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Sign In as Admin"}
            </Button>
          </form>
        )}

        {mode === "student" && (
          <p className="text-center text-[#86868b] mt-6 text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-accent hover:underline">
              Sign up
            </Link>
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default Login;
