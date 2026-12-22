import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerUser } from "@/lib/authService";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import logoImg from "@/assets/growth-logo.png";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const { refreshAuth } = useAuth();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const result = await registerUser({ fullName, email, password });
      refreshAuth();

      if (result.requiresEmailConfirmation) {
        toast.success(
          "Account created! Please check your email inbox to verify your account before logging in."
        );
        navigate("/login");
      } else {
        toast.success("Account created successfully! Welcome to Crafterz Prime Tech.");
        navigate("/courses");
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again.";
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
        <Link to="/" className="flex items-center justify-center mb-8">
          <img
            src={logoImg}
            alt="Crafterz Prime Tech"
            className="h-12 w-auto object-contain"
          />
        </Link>

        <h1 className="text-2xl font-display font-bold text-white text-center mb-2">
          Create Account
        </h1>
        <p className="text-[#86868b] text-center mb-8 text-sm">
          Join Crafterz Prime Tech & start learning
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-lg bg-destructive/15 border border-destructive/40 text-red-300 text-xs"
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" />
            <Input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="pl-10 bg-black/70 border-white/[0.12] text-white"
              required
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" />
            <Input
              type="email"
              placeholder="Email"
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
              placeholder="Password (min 6 chars, letter + number)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10 bg-black/70 border-white/[0.12] text-white"
              minLength={6}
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
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="text-center text-[#86868b] mt-6 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-accent hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
